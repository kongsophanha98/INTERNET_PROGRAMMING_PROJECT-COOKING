# Entity-Relationship Diagram (ERD)

```mermaid
erDiagram
    RECIPE ||--o{ BOOKING : "has many (1-N)"
    RECIPE {
        int id PK
        string title
        string description
        string instructions
        datetime createdAt
        datetime updatedAt
    }
    BOOKING {
        int id PK
        string guestName
        int recipeId FK
        datetime createdAt
        datetime updatedAt
    }
    INGREDIENT {
        int id PK
        string name
        string unit
        datetime createdAt
        datetime updatedAt
    }