# Bug Fixes — Smart Campus Service Request API

## Bug 1: Missing comma in ServiceRequest schema
- File: src/models/ServiceRequest.js
- Why it happened: The `priority` field definition had no trailing comma, so the next property (`status`) caused a SyntaxError on startup.
- Fix: Added the missing comma after the `priority` line.

## Bug 2: Assignment instead of comparison in requireAdmin
- File: src/middleware/auth.js
- Why it happened: `if (req.user.role = 'admin')` assigns instead of compares, so the condition is always true and any logged-in student passes the admin check.
- Fix: Changed it to `req.user.role === 'admin'`.

## Bug 3: Status workflow allowed skipping steps
- File: src/utils/workflow.js
- Why it happened: `canTransition` used `next > current`, so a request could jump from Submitted directly to Resolved.
- Fix: Changed it to `next === current + 1` so each step moves only one position forward.

## Bug 4: GET /api/requests/:id had no ownership check
- File: src/routes/requests.js
- Why it happened: The handler returned the request without checking who owned it, so any student could read another student's request.
- Fix: Added an `isOwnerOrAdmin` check that returns 403 when the user is neither owner nor admin.

## Bug 5: Unresolved-by-category stats counted Closed requests
- File: src/routes/requests.js
- Why it happened: The aggregation used `status: { $ne: 'Resolved' }`, which also matched `Closed`, although the README says only open statuses are unresolved.
- Fix: Changed the match to `$in: ['Submitted', 'Assigned', 'In Progress']`.

## Bug 6: Invalid status transition returned 400 instead of 409
- File: src/routes/requests.js
- Why it happened: The status and assign handlers returned 400 for a blocked transition, but the README specifies 409 Conflict for state conflicts.
- Fix: Changed those responses to 409.

## Bug 7: Error handler leaked stack traces and treated Cast/Validation errors as 500
- File: src/middleware/errorHandler.js
- Why it happened: The handler always sent `err.stack` to the client and had no handling for Mongoose CastError/ValidationError, so invalid ids gave 500 and internal paths were exposed.
- Fix: Return 400 for CastError/ValidationError, return a generic 500 message with no stack, and keep stack logging server-side.

## Warning: Duplicate email index in User schema
- File: src/models/User.js
- Why it happened: `email` had `unique: true` on the field and also a separate `userSchema.index({ email: 1 }, { unique: true })`, creating the same index twice and causing a Mongoose warning.
- Fix: Removed the redundant `userSchema.index(...)` line.