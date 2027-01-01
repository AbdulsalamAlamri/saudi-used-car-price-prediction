# REST API

Local Flask base URL: `http://127.0.0.1:5000`. The React development server
forwards requests beginning with `/api` to Flask, removing the prefix.

JSON endpoints use a common envelope with `success`, `data` and `error`.
CSV and SQLite downloads return files instead.

## Endpoints

| Method | Path | Access |
| --- | --- | --- |
| GET | `/` | Public health check |
| POST | `/predict` | Guest or signed-in user |
| POST | `/auth/register` | Public |
| POST | `/auth/login` | Public |
| GET, PUT | `/auth/profile` | Signed-in user |
| GET | `/history` | Guest's anonymous records, own records, or all for admin |
| GET | `/history/<id>` | Anonymous records or owner/admin |
| DELETE | `/history/<id>` | Owner/admin |
| GET | `/report/<id>` | Anonymous records or owner/admin |
| GET | `/report/<id>/download` | Authorized; CSV |
| GET | `/admin/users` | Admin |
| PUT | `/admin/users/<id>/toggle` | Admin |
| DELETE | `/admin/users/<id>` | Admin |
| GET | `/admin/stats` | Admin |
| GET, POST | `/admin/models` | Admin |
| PUT | `/admin/models/<id>/activate` | Admin; metadata only |
| POST | `/admin/upload-dataset` | Admin; multipart CSV |
| GET | `/admin/predictions` | Admin |
| GET, POST | `/admin/backup` | Admin |
| GET | `/admin/backup/export` | Admin; SQLite file |

Protected endpoints require the header `Authorization: Bearer <token>`.

## Example prediction request

```json
{
  "Make": "Toyota",
  "Type": "Camry",
  "Year": 2019,
  "Origin": "Saudi",
  "Color": "White",
  "Options": "Full",
  "Engine_Size": 2.5,
  "Fuel_Type": "Gas",
  "Gear_Type": "Automatic",
  "Mileage": 50000,
  "Region": "Riyadh"
}
```

Send as JSON to `POST /predict`. The response includes `predicted_price`,
`ci90_lower`, `ci90_upper`, `segment`, `model_name`, `car_age`,
`shap_explanation`, and `history_id` when persistence succeeds.
Prices and range endpoints are in SAR; SHAP contributions are in log1p(price) units.

Invalid JSON and invalid inputs return 400. Authentication and authorization
failures return 401/403; missing records return 404. Missing ML artifacts instruct
the user to train the model. Service failures return JSON errors.

History supports `limit`, `offset`, and `make` filters.
