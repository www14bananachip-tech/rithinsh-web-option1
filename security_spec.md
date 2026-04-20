# Security Specification - Rithinish Jewels Firestore

## 1. Data Invariants
- **Consistency**: Products are public-read but admin-write only.
- **Privacy**: Leads, Appointments, and Custom Orders are write-only for anonymous/public and read-only for Admins. 
- **Ownership**: Orders are strictly tied to a `customerUid`. Only the owner or an admin can read/update an order.
- **Audit**: Every write must include a server-side `createdAt` timestamp.
- **Integrity**: IDs must be valid alphanumeric strings.

## 2. The "Dirty Dozen" Payloads (Denial Tests)
1. **Identity Spoof**: An unauthenticated user tries to read the `leads` collection.
2. **State Shortcutting**: A user tries to update their order status from `Pending` directly to `Delivered`.
3. **Ghost Field**: A user tries to add an `isAdmin: true` field to their profile or lead document.
4. **Relational Poisoning**: A user submits a custom order with a `phone` field containing a 1MB string.
5. **Timestamp Forge**: A user tries to set a `createdAt` date in the past.
6. **Orphaned Write**: Creating an order for a `customerUid` that doesn't match the auth token.
7. **Rate Manipulation**: A non-admin user tries to update the `rates/coimbatore` document.
8. **Catalog Vandalism**: A public user tries to delete a `product` document.
9. **Junk ID Injection**: Using a 500-character document ID with emojis for a new lead.
10. **Query Scrape**: Authenticated user tries to list ALL orders (not just their own).
11. **PII Leak**: Unauthenticated user tries to `get` a specific lead by ID.
12. **Immutable Swap**: User tries to change their `customerUid` on an existing order.

## 3. Test Runner Checklist
- [ ] `isValidId` blocks 100+ char IDs.
- [ ] `isMember` logic correctly isolates orders.
- [ ] `affectedKeys().hasOnly()` blocks status jumps in orders.
- [ ] `request.time` enforcement on all timestamps.
- [ ] `exists()` verification for product presence in order lines.
