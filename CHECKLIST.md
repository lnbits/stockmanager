# Inventory migration checks

[Source inventory](https://github.com/lnbits/inventory/tree/06c64bd062d68da010fee9196ea62e04ef196eed)

- Authenticated inventory, item, manager and logs APIs with two account partitions.
- Revocable manager capabilities, scoped tags, unapproved proposals, filtered public catalog.
- Atomic quantity decrements, retries bound to item IDs and quantities, history, rollback and concurrency.
- Photo gallery, external asset references, JSON import/export, search, filters, pagination, merchant callers.
- Owner and manager screens with desktop/mobile light and dark comparisons. The original payment listener only logs, so no payment permissions are requested.
