import { useState, useEffect } from 'react';
import api from '../../api/client';
import { useToast } from '../../components/Toast';
import ErrorBanner from '../../components/ErrorBanner';
import LoadingSpinner from '../../components/LoadingSpinner';
import { HiOutlineShieldCheck, HiOutlineBan, HiOutlineTrash } from 'react-icons/hi';
import './Admin.css';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(0);
  const limit = 15;
  const { addToast } = useToast();

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/users', { params: { limit, offset: page * limit } });
      setUsers(res.data.data.users);
      setTotal(res.data.data.total);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchUsers(); }, [page]);

  const handleToggle = async (userId) => {
    try {
      const res = await api.put(`/admin/users/${userId}/toggle`);
      addToast(res.data.data.message, 'success');
      fetchUsers();
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const handleDelete = async (userId, username) => {
    if (!window.confirm(`Delete user "${username}"? This cannot be undone.`)) return;
    try {
      await api.delete(`/admin/users/${userId}`);
      addToast(`User ${username} deleted`, 'success');
      fetchUsers();
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="admin-page animate-fade" id="admin-users">
      <div className="page-header">
        <h1>User <span className="text-gradient">Management</span></h1>
        <p>Manage user accounts, roles, and access</p>
      </div>

      <ErrorBanner message={error} onClose={() => setError('')} />

      <div className="admin-toolbar">
        <span className="text-secondary text-sm">{total} users total</span>
      </div>

      {loading ? <LoadingSpinner /> : (
        <div className="table-container">
          <table id="users-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Username</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Joined</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td><strong>{u.username}</strong></td>
                  <td>{u.email}</td>
                  <td><span className={`badge ${u.role === 'admin' ? 'badge-warning' : 'badge-accent'}`}>{u.role}</span></td>
                  <td><span className={`badge ${u.is_active ? 'badge-success' : 'badge-danger'}`}>{u.is_active ? 'Active' : 'Disabled'}</span></td>
                  <td>{u.created_at ? new Date(u.created_at).toLocaleDateString('en-GB') : '—'}</td>
                  <td className="actions-cell">
                    <button className="btn btn-sm btn-secondary" onClick={() => handleToggle(u.id)} title={u.is_active ? 'Disable' : 'Enable'}>
                      {u.is_active ? <HiOutlineBan /> : <HiOutlineShieldCheck />}
                    </button>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(u.id, u.username)} title="Delete">
                      <HiOutlineTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {totalPages > 1 && (
        <div className="pagination">
          <button onClick={() => setPage(p => p - 1)} disabled={page === 0}>← Prev</button>
          <span className="text-secondary text-sm">Page {page + 1} of {totalPages}</span>
          <button onClick={() => setPage(p => p + 1)} disabled={page >= totalPages - 1}>Next →</button>
        </div>
      )}
    </div>
  );
}
