mod api;
mod host;

use serde_json::{Value, json};

wit_bindgen::generate!({path:"wasm/stockmanager.wit",world:"stockmanager",generate_all});
struct StockManager;
type Result<T = Value> = std::result::Result<T, &'static str>;

fn run(input: String, action: fn(Value) -> Result) -> String {
    let result = serde_json::from_str(&input)
        .map_err(|_| "Invalid request")
        .and_then(action);
    let (status, body) = match result {
        Ok(value) => (200, value),
        Err(reason) => (400, json!({"detail":reason})),
    };
    json!({"status":status,"headers":{"cache-control":"private, no-store"},"body":body}).to_string()
}

macro_rules! routes{
 ($($name:ident),*)=>{impl Guest for StockManager {
 $(fn $name(input:String)->String {run(input,api::$name)})*
 }};
}
routes!(
    currencies,
    inventories,
    new_inventory,
    edit_inventory,
    delete_inventory,
    items,
    catalog,
    quantities,
    export_items,
    import_items,
    add_item,
    edit_item,
    delete_item,
    managers,
    new_manager,
    edit_manager,
    delete_manager,
    get_manager,
    logs,
    session,
    managed_items,
    propose_item,
    revise_item,
    set_quantity,
    retract_item
);
export!(StockManager);
