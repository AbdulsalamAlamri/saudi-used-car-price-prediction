import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ErrorBanner from '../components/ErrorBanner';
import { HiOutlineLogin } from 'react-icons/hi';
import './Auth.css';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!username.trim() || !password.trim()) {
      setError('Please fill in all fields');
      return;
    }
    const result = await login(username, password);
    if (result.success) {
      navigate('/');
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="auth-page" id="login-page">
      <div className="auth-card animate-slide">
        <div className="auth-header">
          <div className="auth-logo">U</div>
          <h1>Welcome Back</h1>
          <p className="text-secondary">Sign in to your Used Car Pricing account</p>
        </div>

        <ErrorBanner message={error} onClose={() => setError('')} />

        <form onSubmit={handleSubmit}>
          <div className="form-group" style={{ marginBottom: 16 }}>
            <label className="form-label">Username or Email</label>
            <input
              type="text" className="form-input" value={username}
              onChange={e => setUsername(e.target.value)} placeholder="Enter username or email"
              autoFocus id="input-login-username"
            />
          </div>
          <div className="form-group" style={{ marginBottom: 24 }}>
            <label className="form-label">Password</label>
            <input
              type="password" className="form-input" value={password}
              onChange={e => setPassword(e.target.value)} placeholder="Enter password"
              id="input-login-password"
            />
          </div>
          <button type="submit" className="btn btn-primary btn-lg btn-full" disabled={loading} id="btn-login">
            {loading ? '⏳ Signing in...' : <><HiOutlineLogin /> Sign In</>}
          </button>
        </form>

        <p className="auth-footer">
          Don't have an account? <Link to="/register" className="auth-link">Create one</Link>
        </p>
      </div>
    </div>
  );
}
