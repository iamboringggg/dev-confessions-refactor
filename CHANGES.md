# Refactoring Changes

## 1. Variable Renames

| Old Name | New Name | Why |
|---|---|---|
| `x` | `confessionIdCounter` | Clearly describes the counter used to generate confession IDs |
| `d` | `requestBody` | Clearly describes the incoming request body |
| `r` | `routeParams` | Clearly describes the route parameters |
| `t` | `operation` | Clearly describes the operation being performed |
| `tmp` | `newConfession` | Clearly describes the newly created confession |
| `arr` | `sortedConfessions` | Clearly describes the sorted confession collection |
| `result` | `confessionResult` | Clearly describes the response containing confession data and count |
| `i` | `confessionId` | Clearly describes the confession ID |
| `info` | `confession` | Clearly describes the confession object |
| `cat` | `category` | Clearly describes the requested category |
| `cats` | `allowedCategories` | Clearly describes the list of valid categories |
| `stuff` | `categoryConfessions` | Clearly describes confessions matching a category |
| `handler` | `confessionIndex` | Clearly describes the array index of the confession |
| `res2` | `deletedConfessions` | Clearly describes the deleted confession array |
| `startStr` | `startupMessage` | Clearly describes the server startup message |
| `x` | `confession` | Clearly describes the confession used by the category filter |

## 2. Function Splits

### `handleAll()` split into:

- `createConfession()` - handles confession validation and creation.
- `getAllConfessions()` - retrieves all confessions and sorts them.
- `getConfessionById()` - retrieves a confession using its ID.
- `getConfessionsByCategory()` - retrieves confessions matching a category.
- `deleteConfession()` - removes a confession using its ID.

### Why

The original `handleAll()` function handled five different operations. It mixed validation, business logic, data manipulation, logging and HTTP response handling.

The responsibilities were separated into individual functions so that each operation has a clear purpose and can be maintained and tested independently.

## 3. MVC Structure

The application was separated into three layers.

### Routes

`routes/confessionRoutes.js`

The routes receive HTTP requests and delegate them to controllers.

### Controllers

`controllers/confessionController.js`

Controllers handle HTTP request and response concerns and call the appropriate service functions.

### Services

`services/confessionService.js`

Services contain the application's confession business logic and data operations.

### Why

Separating routing, HTTP handling and business logic makes the codebase easier to understand, maintain and test.

## 4. Environment Variables

The server port and delete authorization token were moved from hardcoded values into environment variables.

The application reads:

- `PORT`
- `DELETE_TOKEN`

The `.env.example` file documents the required configuration without exposing the actual secret.

## 5. Shared Categories

The allowed confession categories are now stored in one `allowedCategories` constant instead of being duplicated in multiple parts of the application.

This creates a single source of truth for category validation.

## 6. Inline Comments

Comments were added to explain non-obvious decisions rather than simply describing what the code already does.

For example, the server port comment explains why the port is configurable.

## 7. Behavior Preservation

The existing API endpoints and response behavior were preserved during the refactoring.

Supported endpoints:

- `POST /api/v1/confessions`
- `GET /api/v1/confessions`
- `GET /api/v1/confessions/:id`
- `GET /api/v1/confessions/category/:cat`
- `DELETE /api/v1/confessions/:id`

## 8. Deployment

The project was prepared for deployment, but no live deployment was created for this submission.