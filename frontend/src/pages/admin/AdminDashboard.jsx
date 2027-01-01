import { useState, useEffect } from 'react';
import api from '../../api/client';
import ErrorBanner from '../../components/ErrorBanner';
import LoadingSpinner from '../../components/LoadingSpinner';
import { HiOutlineUsers, HiOutlineChartBar, HiOutlineCube, HiOutlineTrendingUp } from 'react-icons/hi';
import './Admin.css';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => { fetchStats(); }, []);

  const fetchStats = async () => {
    try {
      const res = await api.get('/admin/stats');
      setStats(res.data.data);
    } catch (err) {
      setError(err.message || 'Failed to load stats');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner text="Loading dashboard..." />;

  return (
    <div className="admin-page animate-fade" id="admin-dashboard">
      <div className="page-header">
        <h1>Admin <span className="text-gradient">Dashboard</span></h1>
        <p>System overview, usage metrics, and model performance</p>
      </div>

      <ErrorBanner message={error} onClose={() => setError('')} />

      {stats && (
        <>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon" style={{ background: 'rgba(108,99,255,0.15)', color: 'var(--accent-light)' }}>
                <HiOutlineUsers />
              </div>
              <span className="stat-label">Total Users</span>
              <span className="stat-value">{stats.users?.total || 0}</span>
            </div>
            <div className="stat-card">
              <div className="stat-icon" style={{ background: 'var(--success-bg)', color: 'var(--success)' }}>
                <HiOutlineTrendingUp />
              </div>
              <span className="stat-label">Active Users</span>
              <span className="stat-value">{stats.users?.active || 0}</span>
            </div>
            <div className="stat-card">
              <div className="stat-icon" style={{ background: 'var(--warning-bg)', color: 'var(--warning)' }}>
                <HiOutlineChartBar />
              </div>
              <span className="stat-label">Total Predictions</span>
              <span className="stat-value">{stats.predictions?.total || 0}</span>
            </div>
            <div className="stat-card">
              <div className="stat-icon" style={{ background: 'rgba(79,172,254,0.15)', color: '#4facfe' }}>
                <HiOutlineCube />
              </div>
              <span className="stat-label">Avg Price (SAR)</span>
              <span className="stat-value">{stats.predictions?.average_price ? Math.round(stats.predictions.average_price).toLocaleString() : '—'}</span>
            </div>
          </div>

          <div className="admin-grid">
            <div className="card">
              <h3>Prediction Activity</h3>
              <div className="activity-list">
                <div className="activity-row">
                  <span>Last 24 hours</span>
                  <span className="badge badge-accent">{stats.predictions?.last_24h || 0}</span>
                </div>
                <div className="activity-row">
                  <span>Last 7 days</span>
                  <span className="badge badge-accent">{stats.predictions?.last_7d || 0}</span>
                </div>
                <div className="activity-row">
                  <span>Last 30 days</span>
                  <span className="badge badge-accent">{stats.predictions?.last_30d || 0}</span>
                </div>
              </div>
            </div>

            <div className="card">
              <h3>Top Car Makes</h3>
              <div className="top-makes">
                {(stats.top_makes || []).slice(0, 8).map((item, i) => (
                  <div className="make-row" key={i}>
                    <span className="make-rank">#{i + 1}</span>
                    <span className="make-name">{item.make}</span>
                    <div className="make-bar-bg">
                      <div className="make-bar" style={{ width: `${(item.count / (stats.top_makes[0]?.count || 1)) * 100}%` }} />
                    </div>
                    <span className="make-count">{item.count}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <h3>Active Model</h3>
              {stats.active_model ? (
                <div className="model-info-card">
                  <div className="model-name-tag">
                    <span className="badge badge-success">Active</span>
                    <strong>{stats.active_model.model_name}</strong>
                    <span className="text-secondary">v{stats.active_model.version}</span>
                  </div>
                  <div className="metrics-grid">
                    <div className="metric"><span className="metric-label">R²</span><span className="metric-val">{stats.model_metrics?.R2?.toFixed(4)}</span></div>
                    <div className="metric"><span className="metric-label">MAE</span><span className="metric-val">{stats.model_metrics?.MAE?.toFixed(0)}</span></div>
                    <div className="metric"><span className="metric-label">RMSE</span><span className="metric-val">{stats.model_metrics?.RMSE?.toFixed(0)}</span></div>
                    <div className="metric"><span className="metric-label">MAPE</span><span className="metric-val">{stats.model_metrics?.MAPE?.toFixed(2)}%</span></div>
                  </div>
                </div>
              ) : <p className="text-secondary">No active model</p>}
            </div>

            {stats.model_metrics?.comparison && (
              <div className="card">
                <h3>Model Comparison</h3>
                <div className="table-container" style={{ border: 'none' }}>
                  <table>
                    <thead>
                      <tr><th>Model</th><th>R²</th><th>MAE</th><th>MAPE</th></tr>
                    </thead>
                    <tbody>
                      {Object.entries(stats.model_metrics.comparison).map(([name, m]) => (
                        <tr key={name}>
                          <td><strong>{name}</strong></td>
                          <td>{m.R2?.toFixed(4)}</td>
                          <td>{m.MAE?.toFixed(0)}</td>
                          <td>{m.MAPE?.toFixed(2)}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
