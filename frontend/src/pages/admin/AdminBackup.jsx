import { useState, useEffect } from 'react';
import api from '../../api/client';
import { useToast } from '../../components/Toast';
import ErrorBanner from '../../components/ErrorBanner';
import LoadingSpinner from '../../components/LoadingSpinner';
import { HiOutlinePlus, HiOutlineDownload } from 'react-icons/hi';
import './Admin.css';

export default function AdminBackup() {
  const [backups, setBackups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState('');
  const { addToast } = useToast();

  const fetchBackups = async () => {
    try {
      const res = await api.get('/admin/backup');
      setBackups(res.data.data.backups);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBackups(); }, []);

  const handleCreate = async () => {
    setCreating(true);
    try {
      await api.post('/admin/backup');
      addToast('Backup created successfully', 'success');
      fetchBackups();
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setCreating(false);
    }
  };

  const handleExport = async () => {
    try {
      const res = await api.get('/admin/backup/export', { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `carpricing_export_${new Date().toISOString().slice(0, 10)}.db`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      addToast('Database exported', 'success');
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const formatSize = (bytes) => {
    if (!bytes) return '—';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / 1048576).toFixed(1)} MB`;
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="admin-page animate-fade" id="admin-backup">
      <div className="page-header">
        <h1>Database <span className="text-gradient">Backup</span></h1>
        <p>Create, manage, and export database backups</p>
      </div>

      <ErrorBanner message={error} onClose={() => setError('')} />

      <div className="admin-toolbar">
        <button className="btn btn-primary btn-sm" onClick={handleCreate} disabled={creating}>
          <HiOutlinePlus /> {creating ? 'Creating...' : 'Create Backup'}
        </button>
        <button className="btn btn-secondary btn-sm" onClick={handleExport}>
          <HiOutlineDownload /> Export Live Database
        </button>
      </div>

      <div className="table-container">
        <table id="backup-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>File</th>
              <th>Size</th>
              <th>Status</th>
              <th>Created</th>
            </tr>
          </thead>
          <tbody>
            {backups.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: 48, color: 'var(--text-secondary)' }}>
                  No backups yet. Create your first backup above.
                </td>
              </tr>
            ) : backups.map(b => (
              <tr key={b.id}>
                <td>{b.id}</td>
                <td><strong>{b.backup_file}</strong></td>
                <td>{formatSize(b.size_bytes)}</td>
                <td>
                  <span className={`badge ${b.status === 'success' ? 'badge-success' : 'badge-danger'}`}>
                    {b.status}
                  </span>
                </td>
                <td>{b.created_at ? new Date(b.created_at).toLocaleString('en-GB') : '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
