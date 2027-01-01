# Saudi Used Car Price Prediction

A full-stack machine learning graduation project for estimating used-car prices
in Saudi Arabia. Developed as part of the Computer Science program at King Khalid
University.

The application takes vehicle characteristics, predicts the estimated value in
Saudi riyals (SAR), shows a residual-based price range and provides SHAP
explanations for the prediction.

## Features

- Predict vehicle prices from 11 input attributes using a tuned LightGBM regressor.
- Explain the top contributing features using SHAP in log-price units.
- Compare LightGBM, Random Forest and CatBoost during training.
- Save valuations, view history and download reports as CSV.
- Register and authenticate accounts using JWT and hashed passwords.
- Use an admin dashboard for users, model metadata, dataset uploads and database backups.

## Technology stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, Vite, React Router, Axios, CSS |
| Backend | Python, Flask, Pydantic, REST API |
| Machine learning | LightGBM, CatBoost, scikit-learn, SHAP |
| Data processing | pandas, NumPy |
| Database | SQLite, SQLAlchemy |
| Authentication | JWT, Werkzeug password hashing |

## Dataset and model pipeline

The supplied dataset has 8,035 rows and 13 columns. The cleaning procedure
retains 5,128 rows: it filters prices to 5,000–500,000 SAR (exclusive),
keeps years from 2005 onward and mileage below 500,000 km, removes missing
and duplicate records, drops the Negotiable column, and caps mileage at the
99th percentile.

The model uses 11 raw inputs: make, type, year, origin, color, options, engine
size, fuel type, gear type, mileage and region. Feature engineering adds car
age, mileage per year and make frequency, for 14 total features. Categorical
features are encoded with an OrdinalEncoder. The data is split into 70% training,
15% validation and 15% testing using a fixed seed.

LightGBM is tuned using 20 randomized trials with five-fold cross-validation.
Random Forest and CatBoost are evaluated for comparison. The final deployed
regressor is the tuned LightGBM model. The target is log1p(price), with
predictions transformed back to SAR for evaluation and inference.

Metrics are generated in `model/metrics.json` after training, including MAE,
RMSE, R², MAPE and the comparison between the three models. CV metrics are
calculated in log-price space; test metrics are evaluated in SAR space.


### Evaluation results (retrained January 2027)

The original archive did not contain trained model files. The supplied training
script was run again on the supplied dataset, and the generated artifacts are
included in the private project handoff. The held-out test set contains 770 rows.

| Model | Test R² | Test MAE (SAR) | Test MAPE |
| --- | ---: | ---: | ---: |
| LightGBM | 0.8684 | 12,214.75 | 15.23% |
| RandomForest | 0.8054 | 15,111.89 | 18.35% |
| CatBoost | 0.8572 | 12,752.98 | 15.48% |

For tuned LightGBM, the test RMSE is **24,123.12 SAR** and five-fold
CV R² is **0.8903** in log-price space. These are results from this
retraining run, not historical graduation-report metrics.

## Project structure

```text
saudi-used-car-price-prediction/
├── app/                  # Flask backend
│   ├── database/         # SQLAlchemy models
│   ├── routes/           # API endpoints
│   ├── services/         # Prediction logic
│   └── utils/            # Auth, errors, logging and responses
├── data/                 # Local dataset (not committed by default)
├── docs/                 # API, architecture and schema reference
├── frontend/             # React/Vite frontend
│   ├── public/
│   └── src/
│       ├── api/
│       ├── components/
│       ├── config/
│       ├── context/
│       └── pages/
├── model/                # Generated model artifacts
├── tests/                # Structure and API checks
├── .env.example
├── .gitignore
├── requirements.txt
├── run.py                # Start the Flask API
└── train_model.py        # Train and export model artifacts
```

## Getting started

### Prerequisites

- Python 3.12 (the validation environment)
- Node.js 20 or newer and npm (Node.js 24 used for validation)
- The training CSV, if generated model artifacts are not available

### 1. Set up Python

Open a terminal in the extracted project directory.

**Windows PowerShell:**

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
Copy-Item .env.example .env
python -c "import secrets; print(secrets.token_urlsafe(48))"
```

**macOS/Linux:**

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
cp .env.example .env
python -c "import secrets; print(secrets.token_urlsafe(48))"
```

Open `.env` and set `JWT_SECRET_KEY` to the generated value (at least
32 characters). To enable the admin account, set your own `ADMIN_PASSWORD`
of at least 8 characters before the first launch. Its username is `admin`.
The regular app supports guests and allows registration without an admin.
Do not publish the real `.env`.

### 2. Prepare the trained model

If the four generated files are not already in `model/`, put the original
`UsedCarsSA_Clean_EN.csv` in `data/` and run:

```bash
python train_model.py
```

Training runs hyperparameter search, model comparison and cross-validation, so
it may take several minutes or longer depending on CPU resources. The script
exports `car_model.pkl`, `encoder.pkl`, `bundle.json` and `metrics.json`.

The model and dataset are excluded by default from Git; verify redistribution
permissions and supply the dataset through an authorized source if publishing
the repository. Use only trusted model artifacts generated by the training script.

### 3. Start the backend (terminal 1)

```bash
python run.py
```

The Flask API is available at http://127.0.0.1:5000.
SQLite tables are created automatically in `instance/`.

### 4. Start the frontend (terminal 2)

From the project root:

```bash
cd frontend
npm ci
npm run dev
```

Open **http://127.0.0.1:3000** to use the application. Keep both terminals running.

## Tests

From the project root (Python environment activated):

```bash
python tests/check_structure.py
python tests/test_api.py
```

The API integration checks require trained artifacts and use a temporary SQLite
database rather than existing user data.

To validate the frontend build:

```bash
cd frontend
npm ci
npm run build
```

## Limitations

- This is an academic local-development application, not a production-ready
  service or guaranteed valuation.
- The dataset represents historical listed prices, not verified current sale prices.
- Mileage capping and make-frequency mapping are computed before splitting,
  and the encoder is fitted before the full-data CV. These are limitations of
  the original evaluation design; a future version should fit preprocessing
  within each fold and evaluate on an untouched holdout.
- The approximate 90% range is based on segment residual standard deviations
  rather than a calibrated prediction interval. Actual coverage is not guaranteed.
- SHAP explains the model output in log-price units; it does not establish causality.
- Admin model activation modifies tracking metadata rather than replacing the
  loaded model; uploading data does not automatically trigger retraining.
- Production deployment requires further security, privacy, dependency and
  operational review.

## Documentation

- [Architecture](docs/architecture.md)
- [REST API](docs/api.md)
- [Database schema reference](docs/schema.sql)
- [Dataset information](data/README.md)

## Developers

- Abdulsalam Saeed Alamri | [GitHub](https://github.com/AbdulsalamAlamri) | [LinkedIn](https://www.linkedin.com/in/abdulsalam-alamri10)
- Muhannad Fayez Alamri | [GitHub](https://github.com/muhannad13) | [LinkedIn](https://www.linkedin.com/in/muhannad-alamri-1sa13)

## Data and licensing

Review the dataset's original license and applicable academic/team publication
requirements before redistributing the source data or trained artifacts.
No third-party code or dataset license is asserted by this repository.
