# Stock Manager

Rust WASM migration of [LNbits Inventory](https://github.com/lnbits/inventory/tree/06c64bd062d68da010fee9196ea62e04ef196eed). The original MIT templates, gallery, styles and icon are adapted for the LNbits sandbox.

**Unreleased development version.** Use a fresh test installation of [LNbits dev 8cb59c1d92a57280687e5729b7a15babe443eef2](https://github.com/lnbits/lnbits/tree/8cb59c1d92a57280687e5729b7a15babe443eef2). This build requires atomic storage and the LNbits Assets bridge. Stock Manager has no registry release. It creates a private schema and leaves Python Inventory data untouched.

## Missing features

- **Existing merchant integrations.** [TPoS](https://github.com/lnbits/tpos/blob/80e0290fc3939d936674ded918407c5feb056727/services_inventory.py) and [Webshop](https://github.com/lnbits/webshop/blob/c42cf5c0529d457682be32b999f8f1a1ef9434ea/services.py) call Python Inventory and omit a stable order ID. Clients must use the [Stock Manager API](#integration) and send an `idempotency_key` for each adjustment. Tests confirmed that two concurrent requests for the same sale decrement stock once.
- **Direct JSON download.** Choose **Settings → Export Items (JSON)**, confirm **Open New Tab** and use **Save As** in the authenticated tab. The saved JSON works with **Import Items**. Direct downloads through the bridge are limited to CSV.

![Owner inventory](docs/inventory.png)
<img src="docs/manager.png" alt="Manager view" width="290">

## Product photos

Approve the Assets permission for owner uploads. New uploads are private unless you explicitly make them public. Public photos are visible to managers and anyone with the link. Manage unused uploads and visibility in Account → Assets. Deleting an item leaves its photos there. Existing inline images and URLs remain in exports. Managers can still add inline photos without access to the owner's private Assets.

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

The last target runs the compiled ZIP on disposable SQLite and FakeWallet, approves permissions, cycles activation, checks account boundaries, manager revocation, contention, rollback, import and export, then exercises the Vue screens in Chromium. The fixtures use 1440 and 390 pixel viewports and both themes. Dialogs stay within the extension frame. See the [verification checklist](CHECKLIST.md).

## Release gate

Resolve the missing features before release. After full verification and green main CI, tag the exact verified commit with the matching version. The tag workflow verifies the ZIP and publishes that artifact and SHA256SUMS. Check anonymous downloads against the verified artifact.

See [third-party notices](THIRD_PARTY_LICENSE) for the LNbits bridge and WIT adaptations.
