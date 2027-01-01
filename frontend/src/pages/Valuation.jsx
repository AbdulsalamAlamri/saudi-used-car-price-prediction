import { useState } from 'react';
import api from '../api/client';
import PriceCard from '../components/PriceCard';
import ShapChart from '../components/ShapChart';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorBanner from '../components/ErrorBanner';
import {
  MAKES, TYPE_BY_MAKE, ORIGINS, COLORS, OPTIONS,
  FUEL_TYPES, GEAR_TYPES, REGIONS, ENGINE_SIZES, DEFAULT_FORM, YEAR_RANGE, MILEAGE_RANGE
} from '../config/carOptions';
import './Valuation.css';

export default function Valuation() {
  const [form, setForm] = useState({ ...DEFAULT_FORM });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const types = TYPE_BY_MAKE[form.Make] || [];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => {
      const updated = { ...prev, [name]: value };
      if (name === 'Make') {
        const newTypes = TYPE_BY_MAKE[value] || [];
        updated.Type = newTypes[0] || '';
      }
      return updated;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setResult(null);
    setLoading(true);

    try {
      const payload = {
        ...form,
        Year: parseInt(form.Year),
        Engine_Size: parseFloat(form.Engine_Size),
        Mileage: parseInt(form.Mileage),
      };
      const res = await api.post('/predict', payload);
      setResult(res.data.data);
    } catch (err) {
      setError(err.message || 'Prediction failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const years = [];
  for (let y = YEAR_RANGE.max; y >= YEAR_RANGE.min; y--) years.push(y);

  return (
    <div className="valuation-page animate-fade" id="valuation-page">
      <div className="page-header" style={{ textAlign: 'center' }}>
        <h1>
          Used <span className="text-gradient">Car Pricing.</span>
        </h1>
        <p>11 vehicle attributes and 3 engineered features with SHAP explanations</p>
      </div>

      <div className="valuation-layout">
        <div className="valuation-form-section">
          <form className="valuation-form card" onSubmit={handleSubmit} id="valuation-form">
            <ErrorBanner message={error} onClose={() => setError('')} />

            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Make</label>
                <select name="Make" value={form.Make} onChange={handleChange} className="form-select" id="select-make">
                  {MAKES.map(m => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Type (Model)</label>
                <select name="Type" value={form.Type} onChange={handleChange} className="form-select" id="select-type">
                  {types.map(t => <option key={t} value={t}>{t}</option>)}
                  {types.length === 0 && <option value="">—</option>}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Year</label>
                <select name="Year" value={form.Year} onChange={handleChange} className="form-select" id="select-year">
                  {years.map(y => <option key={y} value={y}>{y}</option>)}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Fuel Type</label>
                <select name="Fuel_Type" value={form.Fuel_Type} onChange={handleChange} className="form-select" id="select-fuel">
                  {FUEL_TYPES.map(f => <option key={f} value={f}>{f}</option>)}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Gear Type</label>
                <select name="Gear_Type" value={form.Gear_Type} onChange={handleChange} className="form-select" id="select-gear">
                  {GEAR_TYPES.map(g => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Engine Size (L)</label>
                <select name="Engine_Size" value={form.Engine_Size} onChange={handleChange} className="form-select" id="select-engine">
                  {ENGINE_SIZES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Mileage (KM)</label>
                <input
                  type="number" name="Mileage" value={form.Mileage}
                  onChange={handleChange} className="form-input"
                  min={MILEAGE_RANGE.min} max={MILEAGE_RANGE.max}
                  id="input-mileage"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Region</label>
                <select name="Region" value={form.Region} onChange={handleChange} className="form-select" id="select-region">
                  {REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Origin</label>
                <select name="Origin" value={form.Origin} onChange={handleChange} className="form-select" id="select-origin">
                  {ORIGINS.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Color</label>
                <select name="Color" value={form.Color} onChange={handleChange} className="form-select" id="select-color">
                  {COLORS.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Options</label>
                <select name="Options" value={form.Options} onChange={handleChange} className="form-select" id="select-options">
                  {OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-lg btn-full submit-btn" disabled={loading} id="btn-analyze">
              {loading ? '⏳ Analyzing...' : '🔍 Analyze Vehicle'}
            </button>
          </form>
        </div>

        <div className="valuation-result-section">
          {loading && <LoadingSpinner text="AI is analyzing your vehicle..." />}

          {result && !loading && (
            <>
              <PriceCard
                price={result.predicted_price}
                ciLower={result.ci90_lower}
                ciUpper={result.ci90_upper}
                segment={result.segment}
                modelName={result.model_name}
              />
              <ShapChart shapData={result.shap_explanation} />
            </>
          )}

          {!result && !loading && (
            <div className="empty-result card">
              <div className="empty-icon">🚗</div>
              <h3>Ready to Analyze</h3>
              <p className="text-secondary">Fill in the car details and click "Analyze Vehicle" to get an AI-powered price estimation with SHAP explanations.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
