use crate::{Result, host::*, lnbits::extension::utils_currencies};
use serde_json::{Value, json};

const ITEM: &str = "name description images sku quantity_in_stock price discount_percentage tax_rate reorder_threshold weight_grams unit_cost external_id tags omit_tags is_active internal_note manager_id is_approved";
const INVENTORY: &str =
    "name currency global_discount_percentage default_tax_rate is_tax_inclusive tags omit_tags";
const MANAGER: &str = "name email tags";
const PRIVATE: [&str; 5] = [
    "internal_note",
    "manager_id",
    "unit_cost",
    "reorder_threshold",
    "is_approved",
];

pub fn currencies(_: Value) -> Result {
    Ok(json!(utils_currencies::list_currencies().currencies))
}
pub fn inventories(_: Value) -> Result {
    Ok(Value::Array(list("inventories", None)?))
}
pub fn new_inventory(v: Value) -> Result {
    save_inventory(v, false)
}
pub fn edit_inventory(v: Value) -> Result {
    save_inventory(v, true)
}
pub fn delete_inventory(v: Value) -> Result {
    let inv = field(&v, "inventory_id")?;
    transaction(|tx| {
        get("inventories", inv, Some(tx))?;
        // Every child access also requires this live parent, including manager capabilities.
        delete("inventories", inv, tx)
    })
}
pub fn items(v: Value) -> Result {
    page(&v, children(&v, "items")?, true)
}
pub fn catalog(v: Value) -> Result {
    let rows = children(&v, "items")?
        .into_iter()
        .filter(|r| r["is_approved"] == true && r["is_active"] == true)
        .map(project)
        .collect();
    page(&v, rows, false)
}
pub fn managers(v: Value) -> Result {
    Ok(Value::Array(children(&v, "managers")?))
}
pub fn new_manager(v: Value) -> Result {
    save_manager(v, false)
}
pub fn edit_manager(v: Value) -> Result {
    save_manager(v, true)
}
pub fn get_manager(v: Value) -> Result {
    let m = get("managers", field(&v, "manager_id")?, None)?;
    get("inventories", field(&m, "inventory_id")?, None)?;
    Ok(m)
}
pub fn delete_manager(v: Value) -> Result {
    let m = get_manager(v)?;
    transaction(|tx| delete("managers", field(&m, "id")?, tx))
}
pub fn session(v: Value) -> Result {
    let m = authorize(&v, None)?;
    let inv = get("inventories", field(&m, "inventory_id")?, None)?;
    Ok(json!({"inventory":inv,"manager":choose(&m,"id name tags inventory_id")}))
}
pub fn managed_items(v: Value) -> Result {
    let m = authorize(&v, None)?;
    let rows = list("items", Some(field(&m, "inventory_id")?))?;
    Ok(Value::Array(
        rows.into_iter()
            .filter(|row| access(&m, row, false))
            .map(|r| {
                let own = r["manager_id"] == m["id"];
                let mut safe = project(r);
                if own {
                    safe["manager_id"] = m["id"].clone()
                }
                safe
            })
            .collect(),
    ))
}
pub fn add_item(v: Value) -> Result {
    save_item(v, false, false)
}
pub fn edit_item(v: Value) -> Result {
    save_item(v, true, false)
}
pub fn propose_item(v: Value) -> Result {
    save_item(v, false, true)
}
pub fn revise_item(v: Value) -> Result {
    save_item(v, true, true)
}
pub fn delete_item(v: Value) -> Result {
    remove_item(v, false)
}
pub fn retract_item(v: Value) -> Result {
    remove_item(v, true)
}
pub fn logs(v: Value) -> Result {
    page(&v, children(&v, "logs")?, true)
}
pub fn set_quantity(v: Value) -> Result {
    transaction(|tx| {
        let m = authorize(&v, Some(tx))?;
        let item_id = field(&v, "item_id")?;
        let mut item = get("items", item_id, Some(tx))?;
        let inv = field(&m, "inventory_id")?;
        if !access(&m, &item, false) || v["inventory_id"] != inv {
            return Err("Item is outside manager scope");
        }
        let count = quantity(&v["quantity_in_stock"])?;
        let old = item["quantity_in_stock"].as_i64().unwrap_or(0);
        if old != count || item["quantity_in_stock"].is_null() {
            item["quantity_in_stock"] = json!(count);
            item["updated_at"] = json!(now());
            put("items", inv, &item, tx)?;
            log(inv, item_id, old, count, "manager", &id("edit"), tx)?;
        }
        Ok(project(item))
    })
}
pub fn quantities(v: Value) -> Result {
    let inventory = field(&v, "inventory_id")?;
    let key = field(&v, "idempotency_key")?;
    if key.len() > 96
        || !key
            .bytes()
            .all(|b| b.is_ascii_alphanumeric() || b"_-.".contains(&b))
    {
        return Err("Use a bounded operation ID");
    }
    let receipt = format!("{inventory}_{key}");
    let ids = v["ids"].as_array().ok_or("Missing item IDs")?;
    let quantities = v["quantities"].as_array().ok_or("Missing quantities")?;
    if ids.len() != quantities.len() || ids.is_empty() || ids.len() > 25 {
        return Err("Use 1 to 25 matching item IDs and quantities");
    }
    let source = v["source"].as_str().unwrap_or("system");
    if source.len() > 80 {
        return Err("Invalid source");
    }
    let intent = json!({"ids":ids,"quantities":quantities,"source":source});
    transaction(|tx| {
        get("inventories", inventory, Some(tx))?;
        if exists("receipts", &receipt, tx) {
            return replay(&get("receipts", &receipt, Some(tx))?, &intent);
        }
        let mut rows = Vec::new();
        for (index, (item, qty)) in ids.iter().zip(quantities).enumerate() {
            let item_id = item.as_str().ok_or("Invalid item ID")?;
            if ids[..index].contains(item) {
                return Err("Duplicate item");
            }
            let mut row = get("items", item_id, Some(tx))?;
            if row["inventory_id"] != inventory {
                return Err("Inventory mismatch");
            }
            let delta = quantity(qty)?;
            let Some(before) = row["quantity_in_stock"].as_i64() else {
                continue;
            };
            let after = decrement(before, delta)?;
            if after == before {
                continue;
            }
            row["quantity_in_stock"] = json!(after);
            row["updated_at"] = json!(now());
            put("items", inventory, &row, tx)?;
            log(inventory, item_id, before, after, source, key, tx)?;
            rows.push(row);
        }
        let data = Value::Array(rows);
        put(
            "receipts",
            inventory,
            &json!({"id":receipt,"created_at":now(),"intent":intent,"result":data}),
            tx,
        )?;
        Ok(data)
    })
}
pub fn import_items(v: Value) -> Result {
    let inventory = field(&v, "inventory_id")?;
    let inputs = v["items"]
        .as_array()
        .filter(|a| !a.is_empty() && a.len() <= 75)
        .ok_or("Import 1 to 75 items per batch")?;
    transaction(|tx| {
        get("inventories", inventory, Some(tx))?;
        let mut results = Vec::new();
        for value in inputs {
            let mut row = normalize(value, ITEM)?;
            row["manager_id"] = Value::Null;
            validate_item(&mut row)?;
            stamp(&mut row, inventory, "item", None);
            put("items", inventory, &row, tx)?;
            results.push(row);
        }
        Ok(Value::Array(results))
    })
}
pub fn export_items(v: Value) -> Result {
    let mut rows = children(&v, "items")?;
    for row in &mut rows {
        row.as_object_mut()
            .ok_or("Invalid record")?
            .remove("inventory_id");
        for name in ["images", "tags", "omit_tags"] {
            let raw = row[name].as_str().unwrap_or_default();
            let sep = if name == "images" && (raw.contains("|||") || raw.starts_with("data:")) {
                "|||"
            } else {
                ","
            };
            row[name] = json!(
                raw.split(sep)
                    .map(str::trim)
                    .filter(|s| !s.is_empty())
                    .collect::<Vec<_>>()
            );
        }
    }
    Ok(json!({"items":rows}))
}

fn replay(receipt: &Value, intent: &Value) -> Result {
    if &receipt["intent"] != intent {
        return Err("Operation ID already used for a different adjustment");
    }
    Ok(receipt["result"].clone())
}
fn decrement(before: i64, delta: i64) -> Result<i64> {
    if before < 0 || delta <= 0 {
        return Err("Adjustment must be positive");
    }
    Ok(before.saturating_sub(delta).max(0))
}
fn save_inventory(v: Value, edit: bool) -> Result {
    let mut row = normalize(&v, INVENTORY)?;
    let currency = field(&row, "currency")?;
    if currency != "sat"
        && !utils_currencies::list_currencies()
            .currencies
            .iter()
            .any(|c| c == currency)
    {
        return Err("Invalid currency");
    }
    percent(&row, "default_tax_rate")?;
    percent(&row, "global_discount_percentage")?;
    transaction(|tx| {
        let old = if edit {
            Some(get("inventories", field(&v, "inventory_id")?, Some(tx))?)
        } else {
            None
        };
        stamp(&mut row, "", "inventory", old.as_ref());
        let inv = field(&row, "id")?.to_owned();
        row.as_object_mut()
            .ok_or("Inventory expected")?
            .remove("inventory_id");
        put("inventories", &inv, &row, tx)?;
        Ok(row)
    })
}
fn save_manager(v: Value, edit: bool) -> Result {
    let mut row = normalize(&v, MANAGER)?;
    let inv = field(&v, "inventory_id")?;
    transaction(|tx| {
        get("inventories", inv, Some(tx))?;
        let old = if edit {
            Some(get("managers", field(&v, "manager_id")?, Some(tx))?)
        } else {
            None
        };
        if old.as_ref().is_some_and(|m| m["inventory_id"] != inv) {
            return Err("Manager belongs to another inventory");
        }
        stamp(&mut row, inv, "manager", old.as_ref());
        row["key"] = old.map_or_else(
            || json!(format!("{}{}", id("share"), id("access"))),
            |m| m["key"].clone(),
        );
        put("managers", inv, &row, tx)?;
        Ok(row)
    })
}
fn save_item(v: Value, edit: bool, manager: bool) -> Result {
    let mut row = normalize(&v, ITEM)?;
    let inv = field(&v, "inventory_id")?;
    validate_item(&mut row)?;
    transaction(|tx| {
        get("inventories", inv, Some(tx))?;
        let old = if edit {
            Some(get("items", field(&v, "item_id")?, Some(tx))?)
        } else {
            None
        };
        if old.as_ref().is_some_and(|item| item["inventory_id"] != inv) {
            return Err("Item belongs to another inventory");
        }
        stamp(&mut row, inv, "item", old.as_ref());
        if manager {
            let m = authorize(&v, Some(tx))?;
            if !access(&m, &row, true)
                || old
                    .as_ref()
                    .is_some_and(|i| i["manager_id"] != m["id"] || !access(&m, i, false))
            {
                return Err("Manager cannot modify this item");
            }
            for k in PRIVATE {
                row[k] = old.as_ref().map_or(Value::Null, |i| i[k].clone());
            }
            row["manager_id"] = m["id"].clone();
            row["is_approved"] = json!(false);
            row["is_active"] = json!(false);
        } else if let Some(mid) = row["manager_id"].as_str()
            && get("managers", mid, Some(tx))?["inventory_id"] != inv
        {
            return Err("Manager mismatch");
        }
        if let Some(prev) = old.as_ref()
            && prev["quantity_in_stock"] != row["quantity_in_stock"]
        {
            log(
                inv,
                field(&row, "id")?,
                prev["quantity_in_stock"].as_i64().unwrap_or(0),
                row["quantity_in_stock"].as_i64().unwrap_or(0),
                if manager { "manager" } else { "owner" },
                &id("edit"),
                tx,
            )?;
        }
        put("items", inv, &row, tx)?;
        Ok(if manager { project(row) } else { row })
    })
}
fn remove_item(v: Value, manager: bool) -> Result {
    transaction(|tx| {
        let item_id = field(&v, "item_id")?;
        let row = get("items", item_id, Some(tx))?;
        get("inventories", field(&row, "inventory_id")?, Some(tx))?;
        if manager {
            let m = authorize(&v, Some(tx))?;
            if row["manager_id"] != m["id"] || !access(&m, &row, false) {
                return Err("Not a managed item");
            }
        }
        delete("items", item_id, tx)
    })
}
fn authorize(v: &Value, tx: Option<&str>) -> Result {
    let manager = get("managers", field(v, "manager_id")?, tx)?;
    if field(&manager, "key")? != field(v, "key")? {
        return Err("Invalid manager credential");
    }
    get("inventories", field(&manager, "inventory_id")?, tx)?;
    Ok(manager)
}
fn access(m: &Value, item: &Value, writing: bool) -> bool {
    if m["inventory_id"] != item["inventory_id"] {
        return false;
    }
    if m["tags"].is_null() {
        return true;
    }
    let allowed = tags(&m["tags"]);
    let selected = tags(&item["tags"]);
    !selected.is_empty()
        && if writing {
            selected.iter().all(|t| allowed.contains(t))
        } else {
            selected.iter().any(|t| allowed.contains(t))
        }
}
fn tags(v: &Value) -> Vec<&str> {
    v.as_str()
        .unwrap_or("")
        .split(',')
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .collect()
}
fn log(
    inv: &str,
    item: &str,
    before: i64,
    after: i64,
    source: &str,
    key: &str,
    tx: &str,
) -> Result<()> {
    put(
        "logs",
        inv,
        &json!({"id":id("log"),"inventory_id":inv,"item_id":item,"created_at":now(),"quantity_before":before,"quantity_after":after,"quantity_change":after-before,"source":source,"idempotency_key":key}),
        tx,
    )
}
fn children(v: &Value, table: &str) -> Result<Vec<Value>> {
    let inv = field(v, "inventory_id")?;
    get("inventories", inv, None)?;
    list(table, Some(inv))
}
fn page(v: &Value, mut rows: Vec<Value>, private: bool) -> Result {
    for name in [
        "is_active",
        "manager_id",
        "is_approved",
        "item_id",
        "source",
        "sku",
        "name",
        "tags",
    ] {
        if !private && PRIVATE.contains(&name) {
            continue;
        }
        if let Some(value) = v[name].as_str().filter(|s| !s.is_empty()) {
            rows.retain(|row| {
                row[name].as_str() == Some(value)
                    || row[name].as_bool().is_some_and(|b| b.to_string() == value)
            })
        }
    }
    if let Some(s) = v["search"].as_str() {
        let needle = s.to_lowercase();
        rows.retain(|row| {
            [
                "name",
                "description",
                "sku",
                "tags",
                "item_id",
                "idempotency_key",
            ]
            .iter()
            .any(|k| {
                row[k]
                    .as_str()
                    .unwrap_or("")
                    .to_lowercase()
                    .contains(&needle)
            })
        });
    }
    let sort = v["sortby"]
        .as_str()
        .or_else(|| v["sort_by"].as_str())
        .unwrap_or("created_at");
    if ![
        "created_at",
        "name",
        "price",
        "quantity_in_stock",
        "quantity_change",
        "source",
        "tags",
        "item_id",
    ]
    .contains(&sort)
    {
        return Err("Unknown sorting field");
    }
    rows.sort_by(|a, b| match (a[sort].as_f64(), b[sort].as_f64()) {
        (Some(x), Some(y)) => x.total_cmp(&y),
        _ => a[sort].as_str().cmp(&b[sort].as_str()),
    });
    if v["direction"] != "asc" {
        rows.reverse()
    }
    let offset = v["offset"]
        .as_str()
        .unwrap_or("0")
        .parse::<usize>()
        .map_err(|_| "Invalid offset")?;
    let limit = v["limit"]
        .as_str()
        .unwrap_or("10")
        .parse::<usize>()
        .map_err(|_| "Invalid limit")?
        .min(1000);
    let total = rows.len();
    let data: Vec<_> = rows.into_iter().skip(offset).take(limit).collect();
    Ok(json!({"total":total,"data":data}))
}
fn validate_item(v: &mut Value) -> Result<()> {
    for name in ["price", "unit_cost"] {
        if (name == "price" || !v[name].is_null())
            && !v[name].as_f64().is_some_and(|n| (0.0..=9e15).contains(&n))
        {
            return Err("Invalid price or cost");
        }
    }
    for k in ["quantity_in_stock", "reorder_threshold", "weight_grams"] {
        if !v[k].is_null() {
            quantity(&v[k])?;
        }
    }
    for k in ["is_active", "is_approved"] {
        if v[k].is_null() {
            v[k] = json!(true)
        } else if !v[k].is_boolean() {
            return Err("Invalid item state");
        }
    }
    percent(v, "tax_rate")?;
    percent(v, "discount_percentage")?;
    if let Some(images) = v["images"].as_str() {
        if images.len() > 350_000 {
            return Err("Images exceed the record limit");
        }
        for img in images.split("|||") {
            if img.starts_with("data:")
                && ![
                    "data:image/png;base64,",
                    "data:image/jpeg;base64,",
                    "data:image/webp;base64,",
                ]
                .iter()
                .any(|p| img.starts_with(p))
            {
                return Err("Unsupported image");
            }
        }
    }
    Ok(())
}
fn quantity(v: &Value) -> Result<i64> {
    v.as_i64()
        .filter(|n| (0..=9_007_199_254_740_991).contains(n))
        .ok_or("Invalid quantity")
}
fn percent(v: &Value, k: &str) -> Result<()> {
    if !v[k].is_null() && !v[k].as_f64().is_some_and(|n| (0.0..=100.0).contains(&n)) {
        return Err("Invalid percentage");
    }
    Ok(())
}
fn normalize(v: &Value, names: &str) -> Result {
    let mut row = choose(v, names);
    if field(&row, "name")?.trim().is_empty() || field(&row, "name")?.len() > 256 {
        return Err("Invalid name");
    }
    for name in ["tags", "omit_tags", "images"] {
        if let Some(items) = row[name].as_array() {
            let mut values = Vec::new();
            for item in items {
                values.push(item.as_str().ok_or("Expected strings")?.trim());
            }
            row[name] = json!(values.join(if name == "images" { "|||" } else { "," }));
        } else if !row[name].is_null() && !row[name].is_string() {
            return Err("Invalid list");
        }
    }
    Ok(row)
}
fn choose(v: &Value, names: &str) -> Value {
    let mut row = json!({});
    for name in names.split_whitespace() {
        row[name] = v[name].clone();
    }
    row
}
fn stamp(row: &mut Value, inv: &str, prefix: &str, prev: Option<&Value>) {
    row["id"] = prev.map_or_else(|| json!(id(prefix)), |p| p["id"].clone());
    row["inventory_id"] = json!(inv);
    row["created_at"] = prev.map_or_else(|| json!(now()), |p| p["created_at"].clone());
    row["updated_at"] = json!(now());
}
fn project(mut item: Value) -> Value {
    if let Some(o) = item.as_object_mut() {
        for k in PRIVATE {
            o.remove(k);
        }
    }
    item
}
fn field<'a>(v: &'a Value, k: &str) -> Result<&'a str> {
    v[k].as_str()
        .filter(|s| !s.is_empty())
        .ok_or("Missing field")
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn tag_matrix() {
        let item = json!({"tags":"red, green","inventory_id":"a"});
        let mut m = json!({"inventory_id":"a","tags":null});
        assert!(access(&m, &item, true));
        m["tags"] = json!("");
        assert!(!access(&m, &item, false));
        m["tags"] = json!("red");
        assert!(access(&m, &item, false));
        assert!(!access(&m, &item, true));
        m["tags"] = json!("green, red");
        assert!(access(&m, &item, true));
        m["inventory_id"] = json!("b");
        assert!(!access(&m, &item, false));
    }
    #[test]
    fn stock_saturates_and_rejects_negative_adjustments() {
        assert_eq!(decrement(2, 7), Ok(0));
        assert_eq!(decrement(5, 2), Ok(3));
        assert!(decrement(1, -2).is_err());
        assert!(quantity(&json!(1.5)).is_err());
    }
    #[test]
    fn retry_is_bound_to_intent() {
        let ops = json!({"ids":["a"],"quantities":[1]});
        let receipt = json!({"intent":ops,"result":[1]});
        assert_eq!(replay(&receipt, &ops), Ok(json!([1])));
        assert!(replay(&receipt, &json!({"ids":["b"],"quantities":[1]})).is_err());
    }
    #[test]
    fn no_private_fields_or_undeclared_fields() {
        let row=normalize(&json!({"name":"Coffee","private":"x","manager_id":"hidden","unit_cost":2,"price":4,"internal_note":"hidden"}),ITEM).unwrap();
        let safe = project(row);
        for k in ["private", "manager_id", "unit_cost", "internal_note"] {
            assert!(safe.get(k).is_none())
        }
        assert_eq!(safe["price"], 4)
    }
    #[test]
    fn validate_import_and_photo_formats() {
        let mut item = normalize(
            &json!({"name":"Coffee","price":3,"images":["a","b"],"tags":["red","blue"]}),
            ITEM,
        )
        .unwrap();
        validate_item(&mut item).unwrap();
        assert_eq!(item["images"], "a|||b");
        assert_eq!(item["tags"], "red,blue");
        for (name, value) in [
            ("price", json!(-1)),
            ("quantity_in_stock", json!(-2)),
            ("tax_rate", json!(101)),
            ("images", json!("data:text/html;base64,QQ==")),
        ] {
            let mut invalid = item.clone();
            invalid[name] = value;
            assert!(validate_item(&mut invalid).is_err());
        }
    }
    #[test]
    fn paging_and_sorting() {
        let rows = vec![
            json!({"name":"coffee","price":4}),
            json!({"name":"Coffee","price":2}),
            json!({"name":"tea","price":1}),
        ];
        let result = page(
            &json!({"search":"COFFEE","sortby":"price","direction":"asc","limit":"1"}),
            rows,
            true,
        )
        .unwrap();
        assert_eq!(result["total"], 2);
        assert_eq!(result["data"][0]["price"], 2);
    }
}
