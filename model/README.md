# Generated model assets

Run `python train_model.py` from the repository root to generate:

- `car_model.pkl` — fitted LightGBM regressor
- `encoder.pkl` — fitted ordinal encoder
- `bundle.json` — feature order, category mappings and interval margins
- `metrics.json` — model evaluation and comparison metrics

The binary artifacts and generated metadata are ignored by Git by default.
Only load trusted pickle/joblib files. Train and serve the artifacts with the
same dependency versions.
