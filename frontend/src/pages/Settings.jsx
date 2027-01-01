import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import ErrorBanner from '../components/ErrorBanner';
import { HiOutlineUser, HiOutlineMail, HiOutlineShieldCheck, HiOutlineCalendar, HiOutlineLogout, HiOutlineSave } from 'react-icons/hi';
import './Settings.css';

export default function Settings() {
  const { user, isAuthenticated, logout, updateProfile } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ username: user?.username || '', email: user?.email || '' });
  const [error, setError] = useState('');

  if (!isAuthenticated) {
    return (
      <div className="settings-page animate-fade" id="settings-page">
        <div className="page-header">
          <h1><span className="text-gradient">Settings</span></h1>
          <p>Please log in to view your profile settings</p>
        </div>
        <div className="empty-result card">
          <div className="empty-icon">🔒</div>
          <h3>Not Authenticated</h3>
          <p className="text-secondary">Log in to access your profile and settings.</p>
          <button className="btn btn-primary" onClick={() => navigate('/login')} style={{ marginTop: 16 }}>Login</button>
        </div>
      </div>
    );
  }

  const handleSave = async (e) => {
    e.preventDefault();
    setError('');
    const result = await updateProfile(form);
    if (result.success) {
      addToast('Profile updated successfully', 'success');
      setEditing(false);
    } else {
      setError(result.error);
    }
  };

  const handleLogout = () => {
    logout();
    addToast('Logged out successfully', 'info');
    navigate('/login');
  };

  return (
    <div className="settings-page animate-fade" id="settings-page">
      <div className="page-header">
        <h1><span className="text-gradient">Settings</span></h1>
        <p>Manage your account and profile</p>
      </div>

      <div className="settings-layout">
        <div className="card profile-card">
          <div className="profile-header">
            <div className="profile-avatar">{user?.username?.[0]?.toUpperCase()}</div>
            <div>
              <h2>{user?.username}</h2>
              <span className="badge badge-accent">{user?.role}</span>
            </div>
          </div>

          <div className="profile-info">
            <div className="info-row">
              <HiOutlineMail className="info-icon" />
              <div>
                <span className="info-label">Email</span>
                <span className="info-value">{user?.email}</span>
              </div>
            </div>
            <div className="info-row">
              <HiOutlineShieldCheck className="info-icon" />
              <div>
                <span className="info-label">Role</span>
                <span className="info-value">{user?.role}</span>
              </div>
            </div>
            <div className="info-row">
              <HiOutlineCalendar className="info-icon" />
              <div>
                <span className="info-label">Joined</span>
                <span className="info-value">
                  {user?.created_at ? new Date(user.created_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' }) : '—'}
                </span>
              </div>
            </div>
            <div className="info-row">
              <HiOutlineUser className="info-icon" />
              <div>
                <span className="info-label">Status</span>
                <span className={`badge ${user?.is_active ? 'badge-success' : 'badge-danger'}`}>
                  {user?.is_active ? 'Active' : 'Inactive'}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="card edit-card">
          <h3>Edit Profile</h3>
          <ErrorBanner message={error} onClose={() => setError('')} />

          <form onSubmit={handleSave}>
            <div className="form-group" style={{ marginBottom: 16 }}>
              <label className="form-label">Username</label>
              <input
                type="text" className="form-input" value={form.username}
                onChange={e => { setForm(p => ({ ...p, username: e.target.value })); setEditing(true); }}
                id="input-username"
              />
            </div>
            <div className="form-group" style={{ marginBottom: 24 }}>
              <label className="form-label">Email</label>
              <input
                type="email" className="form-input" value={form.email}
                onChange={e => { setForm(p => ({ ...p, email: e.target.value })); setEditing(true); }}
                id="input-email"
              />
            </div>
            <button type="submit" className="btn btn-primary btn-full" disabled={!editing} id="btn-save-profile">
              <HiOutlineSave /> Save Changes
            </button>
          </form>

          <div className="divider" />

          <button className="btn btn-danger btn-full" onClick={handleLogout} id="btn-settings-logout">
            <HiOutlineLogout /> Logout
          </button>
        </div>
      </div>
    </div>
  );
}
