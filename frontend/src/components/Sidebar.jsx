import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  HiOutlineCalculator, HiOutlineClock, HiOutlineDocumentReport,
  HiOutlineCog, HiOutlineLogin, HiOutlineUserAdd, HiOutlineLogout,
  HiOutlineChartBar, HiOutlineUsers, HiOutlineCube, HiOutlineDatabase
} from 'react-icons/hi';
import './Sidebar.css';

export default function Sidebar() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="sidebar" id="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <span className="logo-icon">U</span>
          <div className="logo-text">
            <span className="logo-title">Used Car</span>
            <span className="logo-subtitle text-gradient">Pricing.</span>
          </div>
        </div>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section">
          <span className="nav-section-title">Main</span>
          <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} id="nav-valuation">
            <HiOutlineCalculator className="nav-icon" />
            <span>Valuation</span>
          </NavLink>
          <NavLink to="/history" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} id="nav-history">
            <HiOutlineClock className="nav-icon" />
            <span>History</span>
          </NavLink>
          <NavLink to="/report" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} id="nav-report">
            <HiOutlineDocumentReport className="nav-icon" />
            <span>Report</span>
          </NavLink>
          <NavLink to="/settings" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} id="nav-settings">
            <HiOutlineCog className="nav-icon" />
            <span>Settings</span>
          </NavLink>
        </div>

        {isAdmin && (
          <div className="nav-section">
            <span className="nav-section-title">Admin</span>
            <NavLink to="/admin" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} id="nav-admin-dashboard">
              <HiOutlineChartBar className="nav-icon" />
              <span>Dashboard</span>
            </NavLink>
            <NavLink to="/admin/users" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} id="nav-admin-users">
              <HiOutlineUsers className="nav-icon" />
              <span>Users</span>
            </NavLink>
            <NavLink to="/admin/models" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} id="nav-admin-models">
              <HiOutlineCube className="nav-icon" />
              <span>Models</span>
            </NavLink>
            <NavLink to="/admin/backup" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} id="nav-admin-backup">
              <HiOutlineDatabase className="nav-icon" />
              <span>Backup</span>
            </NavLink>
          </div>
        )}
      </nav>

      <div className="sidebar-footer">
        {isAuthenticated ? (
          <div className="user-section">
            <div className="user-avatar">{user?.username?.[0]?.toUpperCase() || 'U'}</div>
            <div className="user-info">
              <span className="user-name">{user?.username}</span>
              <span className="user-role">{user?.role}</span>
            </div>
            <button className="logout-btn" onClick={handleLogout} title="Logout" id="btn-logout">
              <HiOutlineLogout />
            </button>
          </div>
        ) : (
          <div className="auth-buttons">
            <NavLink to="/login" className="btn btn-primary btn-sm btn-full" id="btn-nav-login">
              <HiOutlineLogin /> Login
            </NavLink>
            <NavLink to="/register" className="btn btn-secondary btn-sm btn-full" id="btn-nav-register">
              <HiOutlineUserAdd /> Register
            </NavLink>
          </div>
        )}
      </div>
    </aside>
  );
}
