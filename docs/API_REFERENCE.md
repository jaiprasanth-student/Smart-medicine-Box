# MediMate REST API reference

Base URL in local development: `http://localhost:4000/api`.

Private endpoints require `Authorization: Bearer <token>`. JSON request bodies are validated on the server.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | API health |
| POST | `/auth/register` | Create an account |
| POST | `/auth/login` | Sign in |
| GET | `/auth/me` | Current account |
| GET | `/medicines` | List medicines with schedules |
| POST | `/medicines` | Create medicine and schedules |
| PUT | `/medicines/:id` | Update a medicine |
| DELETE | `/medicines/:id` | Soft-delete a medicine |
| GET | `/doses?date=YYYY-MM-DD` | Create/list a day's dose events |
| PATCH | `/doses/:id/status` | Mark taken, missed, or skipped |
| GET | `/dashboard?date=YYYY-MM-DD` | Daily counts, stock warnings, and history |

## Example medicine body

```json
{
  "name": "Example medicine",
  "dosage": "1 tablet",
  "form": "Tablet",
  "instructions": "Follow the pharmacy label",
  "stock": 30,
  "refillThreshold": 5,
  "unitsPerDose": 1,
  "effectiveDate": "2026-12-19",
  "schedules": [{"time":"08:00","days":[0,1,2,3,4,5,6]}]
}
```

Weekdays use JavaScript convention: Sunday is 0 and Saturday is 6. Never use example medication data as a treatment recommendation.
