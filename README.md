# Stock Manager

Rust WASM migration of [LNbits Inventory](https://github.com/lnbits/inventory/tree/06c64bd062d68da010fee9196ea62e04ef196eed). The original MIT templates, gallery, styles and icon are adapted for the LNbits sandbox.

**Development only.** Requires LNbits dev `e3a66e8035a8708cae1614312dadfe57cd26d21e`. Released 1.7.1 shares the numeric version and lacks the required transaction API. Fresh installs create a private schema. Existing Inventory data stays in Python.

![Owner inventory](docs/inventory.png)
<img src="docs/manager.png" alt="Manager view" width="290">

## Setup

Use the isolated setup below to install the local ZIP through the extension manager. Approve extension storage read and write for inventory records and manager links, transactions for quantity changes, history and operation receipts, and basic utilities for currencies. No wallet access is needed. Activate the extension and open Stock Manager. Set up a currency, taxes and tags before adding items. Managers receive a revocable link and see only items within their scope. Treat the entire link as a credential. Use HTTPS and redact access paths from logs. Manager proposals need owner approval.

## Integration

Use the base path `/api/v1/ext/stockmanager`. Read public listings from `GET /public/{inventory_id}/items`. Authenticated callers can list `/inventories`, read `/items/{inventory_id}/paginated` and send `PATCH /items/{inventory_id}/quantities` with an order-specific receipt and parallel arrays of up to 25 item IDs and quantities.

```json
{"source":"webshop","idempotency_key":"order-7","ids":["item-example"],"quantities":[3]}
```

Retry an uncertain result with the identical payload. The receipt and log commit together with all decrements. Changed payloads are rejected. Stock history is available at `/logs/{inventory_id}/paginated`. Use the item export endpoint to save JSON and the import dialog to add products.

## Local verification

Use Rust 1.96.1, Node 24, Python 3.12 and uv. Set `LNBITS_CORE_PATH` to an isolated checkout of the SHA above and `LNBITS_REGISTRY_PATH` to an isolated checkout of lnbits/lnbits-extensions-wasm at `f8fc89e69dd1ee6c6a90f42f33405ddf7cf25687`. For paired screenshots set `PYTHON_SOURCE` to the Inventory checkout linked above.

```sh
rustup target add wasm32-wasip2
(cd "$LNBITS_CORE_PATH" && uv sync --locked && npm ci && npx playwright install chromium)
npm ci
make check
make package PYTHON="$LNBITS_CORE_PATH/.venv/bin/python"
make test-integration PYTHON="$LNBITS_CORE_PATH/.venv/bin/python"
```

The last target runs the compiled ZIP on disposable SQLite and FakeWallet, approves permissions, cycles activation, checks account boundaries, manager revocation, contention, rollback, import and export, then exercises the Vue screens in Chromium. The fixtures use 1440 and 390 pixel viewports and both themes. See [checklist](CHECKLIST.md).

## Outstanding differences

* The bridge rejects the original multipart asset upload and thumbnail paths. File photos use JPEG data in the record, up to 350,000 serialized image characters per item. Imported asset IDs and remote URLs round-trip as references. Their previews are unavailable. Network requests from the sandbox remain disabled.
* JSON export returns structured data. Choose Settings, Export Items (JSON), confirm Open New Tab and use Save As. The authenticated response imports directly into Stockmanager. The bridge only supports direct downloads for CSV. The original full-page dialog fits inside the LNbits frame.
* Existing [TPoS](https://github.com/lnbits/tpos/blob/80e0290fc3939d936674ded918407c5feb056727/services_inventory.py) and [webshop](https://github.com/lnbits/webshop/blob/c42cf5c0529d457682be32b999f8f1a1ef9434ea/services.py) callers target Python Inventory and omit a stable operation ID. Their unchanged requests cannot operate this extension. The integration test checks the rejection and the updated JSON contract.

Keep local until these gaps are resolved. After full verification and green main CI, tag the exact verified commit with the matching version. The tag workflow verifies the ZIP and publishes that artifact and SHA256SUMS. Check anonymous downloads against the verified artifact.

See [third-party notices](THIRD_PARTY_LICENSE) for the LNbits bridge and WIT adaptations.
