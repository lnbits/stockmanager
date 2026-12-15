use crate::{Result, lnbits::extension::host as wit};
use serde_json::{Value, json};

pub fn id(prefix: &str) -> String {
    wit::random_id(&wit::RandomIdRequest {
        prefix: prefix.into(),
    })
    .id
}
pub fn now() -> u64 {
    wit::now().timestamp * 1000
}
pub fn get(table: &str, id: &str, tx: Option<&str>) -> Result {
    let row = wit::storage_get(&wit::StorageGetRequest {
        table: table.into(),
        id: id.into(),
        tx_id: tx.map(str::to_owned),
    });
    unpack(&serde_json::from_str(&row.data_json.ok_or("Not found")?).map_err(|_| "Invalid record")?)
}
pub fn exists(table: &str, id: &str, tx: &str) -> bool {
    wit::storage_get(&wit::StorageGetRequest {
        table: table.into(),
        id: id.into(),
        tx_id: Some(tx.into()),
    })
    .data_json
    .is_some()
}
pub fn put(table: &str, inventory: &str, data: &Value, tx: &str) -> Result<()> {
    let raw = json!({"id":data["id"],"inventory":inventory,"created":data["created_at"],"data":data.to_string()});
    if raw.to_string().len() > 900_000 {
        return Err("Record too large");
    }
    if !wit::storage_set(&wit::StorageSetRequest {
        table: table.into(),
        data_json: raw.to_string(),
        tx_id: Some(tx.into()),
    })
    .ok
    {
        return Err("Unable to save");
    }
    Ok(())
}
pub fn delete(table: &str, id: &str, tx: &str) -> Result {
    if !wit::storage_delete(&wit::StorageDeleteRequest {
        table: table.into(),
        id: id.into(),
        tx_id: Some(tx.into()),
    })
    .ok
    {
        return Err("Unable to remove record");
    }
    Ok(json!({"success":true}))
}
pub fn list(table: &str, inventory: Option<&str>) -> Result<Vec<Value>> {
    let filters = inventory.map_or_else(|| json!({}), |id| json!({"inventory":id}));
    let mut rows = Vec::new();
    for _ in 0..80 {
        let p = wit::storage_get_paginated(&wit::StoragePaginatedRequest {
            tx_id: None,
            table: table.into(),
            filters_json: filters.to_string(),
            search: String::new(),
            search_fields: vec![],
            sort_by: "created".into(),
            descending: true,
            limit: 40,
            offset: rows.len() as u32,
        });
        let batch: Vec<Value> = serde_json::from_str(&p.rows_json).map_err(|_| "Invalid page")?;
        if batch.is_empty() && (rows.len() as u64) < p.total {
            return Err("Incomplete list");
        }
        for row in &batch {
            rows.push(unpack(row)?)
        }
        if rows.len() as u64 >= p.total {
            return Ok(rows);
        }
    }
    Err("Too many records for this request")
}
pub fn transaction<T>(op: impl FnOnce(&str) -> Result<T>) -> Result<T> {
    let tx = wit::storage_start_transaction();
    match op(&tx.tx_id) {
        Ok(v) if wit::storage_commit_transaction(&tx).ok => Ok(v),
        Ok(_) => Err("Commit not confirmed"),
        Err(e) => {
            wit::storage_rollback_transaction(&tx);
            Err(e)
        }
    }
}
fn unpack(record: &Value) -> Result {
    serde_json::from_str(record["data"].as_str().ok_or("Missing row data")?)
        .map_err(|_| "Invalid row")
}
