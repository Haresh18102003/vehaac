# Security Specification — VEHA Cloud STEM Library

## 1. Data Invariants
1. **Free Public Read on Published Lessons Only**: `/lessons/{lessonId}` documents with `isPublished == true` are readable by anyone for free open access. Unpublished drafts are readable only by their `authorId` or a verified admin.
2. **No PII in Public Collections**: `/lessons/{lessonId}` never stores email addresses, phone numbers, or home addresses. User emails live strictly in `/users/{userId}/private/profile`, readable and writable solely by `request.auth.uid == userId`.
3. **Creator Identity Integrity**: On `create` in `/lessons/{lessonId}`, `authorId` must equal `request.auth.uid` and `request.auth.token.email_verified == true`. Only a verified admin may set `isOfficial == true`.
4. **Immutable Ownership & Creation Time**: On `update`, `id`, `authorId`, and `createdAt` can never change; `updatedAt` must equal `request.time`.
5. **Private Progress Isolation**: `/users/{userId}/progress/{lessonId}` is strictly isolated to `request.auth.uid == userId`. No blanket reads or cross-user list scraping are permitted.

## 2. Adversarial Payloads ("Dirty Dozen")
1. **Shadow Field Injection** on `/lessons/test`: adding `{ isVerified: true, adminOverride: true }` -> DENIED (`hasOnly`).
2. **Spoofed Author UID** on `/lessons/test`: setting `authorId: "someone-else"` -> DENIED (`authorId == request.auth.uid`).
3. **Unverified Admin Email Spoof**: claiming `mudavathhareshnaik@gmail.com` with `email_verified: false` -> DENIED (`email_verified == true`).
4. **Unauthorized Official Badge**: normal user creating lesson with `isOfficial: true` -> DENIED.
5. **Client Timestamp Forgery**: sending `createdAt: "2020-01-01T00:00:00Z"` -> DENIED (`== request.time`).
6. **ID Poisoning**: creating `/lessons/` with 1500-char or symbol-injected ID -> DENIED (`isValidId`).
7. **Unbounded String / Payload Bomb**: `contentMarkdown` > 8000 chars or `tags.size() > 8` -> DENIED.
8. **Type Poisoning on Update**: changing `durationMinutes` to `"forever"` or `isPublished` to `"yes"` -> DENIED (`isValidLesson`).
9. **Cross-User Progress Read**: User A calling `get` or `list` on `/users/userB/progress` -> DENIED (`isOwner(userId)`).
10. **Cross-User PII Read**: User A calling `get` on `/users/userB/private/profile` -> DENIED.
11. **Draft Scraping**: unauthenticated user querying `/lessons` without `where('isPublished', '==', true)` -> DENIED (`allow list` enforces `resource.data.isPublished == true`).
12. **Immutable Author Tampering**: updating `/lessons/{id}` to change `authorId` or `createdAt` -> DENIED.
