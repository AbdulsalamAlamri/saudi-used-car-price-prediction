# System architecture

The project is a local full-stack machine learning application with a React client,
Flask REST API, a LightGBM regression model and SQLite persistence.

```mermaid
flowchart LR
    A[React / Vite] -->|JSON via /api proxy| B[Flask blueprints]
    B --> C[Pydantic validation]
    C --> D[Prediction service]
    D --> E[Encoder and LightGBM]
    E --> F[Price and SHAP]
    F --> B
    B --> G[(SQLite / SQLAlchemy)]
    H[Training CSV] --> I[train_model.py]
    I --> J[Model artifacts]
    J --> D
```

## Components

| Component | Responsibility |
| --- | --- |
| `frontend/src/` | Valuation form, prediction output, history, reports, authentication, admin pages |
| `app/routes/` | HTTP request routing, validation and access control |
| `app/services/predict_service.py` | Lazy loading, preprocessing, prediction, price segment and SHAP |
| `app/database/models.py` | SQLAlchemy entities and relationships |
| `app/utils/` | JWT, response format, logging and error handling |
| `train_model.py` | Dataset cleaning, feature engineering, time-independent random splits, model comparison, export |
| `data/` | Local training data |
| `model/` | Generated model, encoder, bundle and metrics |
| `tests/` | Static structure checker and API integration checks |

## Inference flow

1. The browser sends 11 vehicle attributes to `POST /predict` through the Vite proxy.
2. Pydantic validates the request. The service loads the trusted model and encoder on first use.
3. Categorical strings are normalized, mileage is capped, and three features are engineered.
4. The encoder transforms categorical fields. LightGBM predicts log1p(price);
   the result is transformed back to SAR.
5. The service estimates a price range using segment residual standard deviations and computes top SHAP contributions.
6. The prediction and feature contributions are stored in SQLite and returned to the client.

The database is created automatically at startup. The SQL file in this folder
is a schema reference, not a required initialization step. It includes destructive
DROP statements; do not execute it against active data.

## Scope

This is a local academic prototype, not a production deployment. Admin model
activation updates tracking metadata and does not hot-swap the inference artifact;
uploaded CSVs are stored but do not automatically retrain it. Restart the backend
after regenerating model files.
