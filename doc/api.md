# Project_COOKING — API Contract

Base URL: `http://localhost:3000`

## Standard Error Format
All error responses (`400`, `404`, etc.) follow the standard NestJS JSON structure:

```json
{
  "statusCode": 400,
  "message": ["name should not be empty"],
  "error": "Bad Request"
}
```

## Endpoints

| Method | Path | Who can call | Request body | Success | Errors |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `GET` | `/ingredients` | Public (M2) | - | `200` `Ingredient[]` | - |
| `GET` | `/ingredients/:id` | Public (M2) | - | `200` `Ingredient` | `400`, `404` |
| `POST` | `/ingredients` | Public (M2) | `{ "name": string, "unit": string }` | `201` `Ingredient` | `400` |
| `PATCH` | `/ingredients/:id` | Public (M2) | `{ "name"?: string, "unit"?: string }` | `200` `Ingredient` | `400`, `404` |
| `DELETE` | `/ingredients/:id` | Public (M2) | - | `204` No Content | `400`, `404` |
| `GET` | `/recipes` | Public (M2) | - | `200` `Recipe[]` | - |
| `GET` | `/recipes/:id` | Public (M2) | - | `200` `Recipe` | `400`, `404` |
| `POST` | `/recipes` | Public (M2) | `{ "title": string, "description"?: string, "instructions"?: string }` | `201` `Recipe` | `400` |
| `PATCH` | `/recipes/:id` | Public (M2) | `{ "title"?: string, "description"?: string, "instructions"?: string }` | `200` `Recipe` | `400`, `404` |
| `DELETE` | `/recipes/:id` | Public (M2) | - | `204` No Content | `400`, `404` |
| `GET` | `/bookings` | Public (M2) | - | `200` `Booking[]` | - |
| `GET` | `/bookings/:id` | Public (M2) | - | `200` `Booking` | `400`, `404` |
| `POST` | `/bookings` | Public (M2) | `{ "guestName": string, "recipeId": number }` | `201` `Booking` | `400`, `404` |
| `PATCH` | `/bookings/:id` | Public (M2) | `{ "guestName"?: string, "recipeId"?: number }` | `200` `Booking` | `400`, `404` |
| `DELETE` | `/bookings/:id` | Public (M2) | - | `204` No Content | `400`, `404` |

## Resource Schemas

### Ingredient
```json
{
  "id": 1,
  "name": "Garlic",
  "unit": "cloves",
  "createdAt": "2026-12-04T12:00:00.000Z",
  "updatedAt": "2026-12-04T12:00:00.000Z"
}
```

### Recipe
```json
{
  "id": 1,
  "title": "Garlic Herb Rice Bowl",
  "description": "Quick aromatic rice bowl with garlic and olive oil.",
  "instructions": "Cook rice, sauté garlic in olive oil, and toss together.",
  "createdAt": "2026-12-04T12:00:00.000Z",
  "updatedAt": "2026-12-04T12:00:00.000Z"
}
```

### Booking
```json
{
  "id": 1,
  "guestName": "Sample Guest",
  "recipeId": 1,
  "createdAt": "2026-12-04T12:00:00.000Z",
  "updatedAt": "2026-12-04T12:00:00.000Z"
}
```