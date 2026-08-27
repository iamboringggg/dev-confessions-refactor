# Refactoring Changes

## Variable Renames

| Old Name | New Name | Why |
|---|---|---|
| `x` | `confessionIdCounter` | Clearly describes the counter used to generate confession IDs |
| `d` | `requestBody` | Clearly describes the incoming request body |
| `r` | `routeParams` | Clearly describes the route parameters |
| `t` | `operation` | Clearly describes which operation `handleAll()` should perform |
| `tmp` | `newConfession` | Clearly describes the newly created confession |
| `arr` | `sortedConfessions` | Clearly describes the sorted confession collection |
| `result` | `confessionResult` | Clearly describes the result containing confession data and count |
| `i` | `confessionId` | Clearly describes the confession ID |
| `info` | `confession` | Clearly describes the confession object |
| `cat` | `category` | Clearly describes the requested category |
| `cats` | `allowedCategories` | Clearly describes the list of valid categories |
| `stuff` | `categoryConfessions` | Clearly describes confessions matching the category |
| `handler` | `confessionIndex` | Clearly describes the array index of the confession |
| `res2` | `deletedConfessions` | Clearly describes the deleted confession array |
| `startStr` | `startupMessage` | Clearly describes the server startup message |
| `x` | `confession` | Clearly describes the confession being processed by the category filter |

## Function Splits

_To be completed in Move 3._

## MVC Structure

_To be completed in Move 4._

## Environment Variables

_To be completed in Move 5._

## Comments

_To be completed in Move 6._