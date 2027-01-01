import { useState, useEffect, useRef } from 'react';
import api from '../../api/client';
import { useToast } from '../../components/Toast';
import ErrorBanner from '../../components/ErrorBanner';
import LoadingSpinner from '../../components/LoadingSpinner';
import { HiOutlineLightningBolt, HiOutlinePlus, HiOutlineUpload } from 'react-icons/hi';
import './Admin.css';

export default function AdminModels() {
  const [models, setModels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ model_name: '', version: '', mae: '', rmse: '', r2: '', mape: '', notes: '' });
  const fileRef = useRef(null);
  const { addToast } = useToast();

  const fetchModels = async () => {
    try {
      const res = await api.get('/admin/models');
      setModels(res.data.data.models);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchModels(); }, []);

  const handleActivate = async (id) => {
    try {
      const res = await api.put(`/admin/models/${id}/activate`);
      addToast(res.data.data.message, 'success');
      fetchModels();
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const body = { ...form };
      ['mae', 'rmse', 'r2', 'mape'].forEach(k => { if (body[k]) body[k] = parseFloat(body[k]); else delete body[k]; });
      await api.post('/admin/models', body);
      addToast('Model registered', 'success');
      setShowForm(false);
      setForm({ model_name: '', version: '', mae: '', rmse: '', r2: '', mape: '', notes: '' });
      fetchModels();
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const handleUpload = async () => {
    const file = fileRef.current?.files[0];
    if (!file) return addToast('Select a CSV file first', 'warning');
    const fd = new FormData();
    fd.append('file', file);
    try {
      const res = await api.post('/admin/upload-dataset', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      addToast(`Dataset uploaded: ${res.data.data.filename}`, 'success');
      fileRef.current.value = '';
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="admin-page animate-fade" id="admin-models">
      <div className="page-header">
        <h1>Model <span className="text-gradient">Management</span></h1>
        <p>View and manage trained ML models</p>
      </div>

      <ErrorBanner message={error} onClose={() => setError('')} />

      <div className="admin-toolbar">
        <button className="btn btn-primary btn-sm" onClick={() => setShowForm(!showForm)}>
          <HiOutlinePlus /> Register Model
        </button>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <input type="file" accept=".csv" ref={fileRef} className="form-input" style={{ padding: '8px', maxWidth: 220 }} />
          <button className="btn btn-secondary btn-sm" onClick={handleUpload}>
            <HiOutlineUpload /> Upload Dataset
          </button>
        </div>
      </div>

      {showForm && (
        <form className="card" onSubmit={handleRegister} style={{ marginBottom: 24, padding: 24 }}>
          <h4 style={{ marginBottom: 16 }}>Register New Model</h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
            <div className="form-group">
              <label className="form-label">Model Name *</label>
              <input className="form-input" value={form.model_name} onChange={e => setForm(p => ({ ...p, model_name: e.target.value }))} required />
            </div>
            <div className="form-group">
              <label className="form-label">Version *</label>
              <input className="form-input" value={form.version} onChange={e => setForm(p => ({ ...p, version: e.target.value }))} required />
            </div>
            <div className="form-group">
              <label className="form-label">R²</label>
              <input className="form-input" type="number" step="0.0001" value={form.r2} onChange={e => setForm(p => ({ ...p, r2: e.target.value }))} />
            </div>
            <div className="form-group">
              <label className="form-label">MAE</label>
              <input className="form-input" type="number" step="0.01" value={form.mae} onChange={e => setForm(p => ({ ...p, mae: e.target.value }))} />
            </div>
            <div className="form-group">
              <label className="form-label">RMSE</label>
              <input className="form-input" type="number" step="0.01" value={form.rmse} onChange={e => setForm(p => ({ ...p, rmse: e.target.value }))} />
            </div>
            <div className="form-group">
              <label className="form-label">MAPE (%)</label>
              <input className="form-input" type="number" step="0.01" value={form.mape} onChange={e => setForm(p => ({ ...p, mape: e.target.value }))} />
            </div>
          </div>
          <div className="form-group" style={{ marginTop: 14 }}>
            <label className="form-label">Notes</label>
            <input className="form-input" value={form.notes} onChange={e => setForm(p => ({ ...p, notes: e.target.value }))} />
          </div>
          <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
            <button type="submit" className="btn btn-primary btn-sm">Save</button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </form>
      )}

      <div className="table-container">
        <table id="models-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Model</th>
              <th>Version</th>
              <th>R²</th>
              <th>MAE</th>
              <th>RMSE</th>
              <th>MAPE</th>
              <th>Status</th>
              <th>Trained</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {models.map(m => (
              <tr key={m.id}>
                <td>{m.id}</td>
                <td><strong>{m.model_name}</strong></td>
                <td>{m.version}</td>
                <td>{m.r2?.toFixed(4) || '—'}</td>
                <td>{m.mae?.toFixed(0) || '—'}</td>
                <td>{m.rmse?.toFixed(0) || '—'}</td>
                <td>{m.mape ? `${m.mape.toFixed(2)}%` : '—'}</td>
                <td><span className={`badge ${m.is_active ? 'badge-success' : 'badge-danger'}`}>{m.is_active ? 'Active' : 'Inactive'}</span></td>
                <td>{m.trained_on ? new Date(m.trained_on).toLocaleDateString('en-GB') : '—'}</td>
                <td>
                  {!m.is_active && (
                    <button className="btn btn-success btn-sm" onClick={() => handleActivate(m.id)} title="Activate">
                      <HiOutlineLightningBolt /> Activate
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
