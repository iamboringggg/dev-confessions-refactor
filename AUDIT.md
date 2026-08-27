# Pre-Refactor Audit

## 1. Poor Variable Names

- `app` is a generic variable name for the Express application.
- `x` is used as the confession ID counter and does not describe its purpose.
- `d` represents the request body but does not communicate what data it contains.
- `r` represents request parameters but has an unclear name.
- `t` represents the operation type but does not describe what it controls.
- `tmp` represents a newly created confession but is too vague.
- `arr` represents the sorted confession collection but does not describe its contents.
- `result` is somewhat generic and could describe the returned collection more clearly.
- `i` represents a confession ID but is too vague.
- `info` represents a confession but does not describe the object clearly.
- `cat` represents a category parameter but has an abbreviated name.
- `cats` represents the allowed categories but has an unclear name.
- `stuff` represents filtered confessions but does not describe its contents.
- `handler` represents the index of the confession to delete but has a misleading name.
- `res2` represents the deleted confession array but has an unclear name.
- `startStr` represents the server startup message but is unnecessarily vague.

## 2. Monolithic Function

- `handleAll()` handles five different operations:
  - Creating a confession
  - Retrieving all confessions
  - Retrieving one confession
  - Filtering confessions by category
  - Deleting a confession
- The function contains validation, business logic, data manipulation, logging and HTTP response handling.
- The function is difficult to understand and test because unrelated operations are combined together.

## 3. Multiple Responsibilities in app.js

- Express application setup is in `app.js`.
- Route definitions are in `app.js`.
- Request handling is in `app.js`.
- Validation logic is in `app.js`.
- Business logic is in `app.js`.
- Data storage is in `app.js`.
- Response formatting is in `app.js`.
- Authentication/authorization logic is in `app.js`.
- Server startup is in `app.js`.

## 4. Missing MVC Structure

- There are no separate `routes/`, `controllers/`, or `services/` directories.
- Routes directly call the monolithic `handleAll()` function.
- Business logic is mixed with HTTP request and response handling.

## 5. Hardcoded Configuration

- The server port `3000` is hardcoded.
- The delete authorization token `supersecret123` is hardcoded in the source code.
- Configuration values should be loaded from environment variables.

## 6. Duplicated Categories

- The allowed category list is declared separately in the create and category operations.
- This creates multiple sources of truth.
- A shared constant should contain the allowed categories.

## 7. Nested Conditional Logic

- The create operation contains deeply nested `if` statements.
- Validation is difficult to follow because several conditions are nested inside one another.
- Early validation returns would make the logic easier to understand.

## 8. Missing Error Handling

- There is no centralized error-handling middleware.
- Unexpected errors could cause inconsistent behavior.
- Database/service errors are not separated from HTTP response handling.

## 9. Inconsistent Response Formats

- Some errors use `.json()`.
- Some errors use `.send()`.
- Error property names are inconsistent, such as `msg` and `error`.
- Existing behavior must be preserved during refactoring.

## 10. Data Storage Coupled to Application

- The `confessions` array is stored directly in `app.js`.
- Data management should be separated from routing and controller logic.

## 11. Unclear Comments and Logging

- Existing log messages such as `"added one info"` and `"fetching all data result"` do not clearly explain the operation.
- Non-obvious logic needs comments explaining why it exists.

## 12. Unnecessary / Unclear Code

- The final `if (confessions.length > 500)` check does not enforce a limit; it only logs a message.
- Its purpose should be reviewed before changing it.
- `parseInt()` is used without explicitly specifying the radix.
- The `getCat` route contains an unnecessary check for `req.params.cat` because the route parameter is already required.

## 13. Security Issue

- The delete token is exposed directly in source code as `supersecret123`.
- Secrets should never be committed to the repository.
- The token should be provided through an environment variable.

## 14. Maintainability

- Adding a new confession operation currently requires modifying the large `handleAll()` function.
- The current structure makes isolated testing difficult.
- The code has high coupling between routing, business logic and HTTP responses.
