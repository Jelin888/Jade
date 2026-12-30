import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ADMIN_NAV } from '../utils/constants';
import Logo from '../components/common/Logo';
import styles from './AdminLayout.module.css';

const AdminLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <div className={styles.layout}>
      {/* Mobile Top Bar */}
      <div className={styles.mobileTopBar}>
        <button className={styles.mobileMenuBtn} onClick={() => setMobileOpen(true)} aria-label="Open menu">
          ☰
        </button>
        <Logo height={36} />
        <div className={styles.mobileAvatar}>{user?.name?.[0]?.toUpperCase() || 'A'}</div>
      </div>

      {/* Overlay for mobile */}
      {mobileOpen && (
        <div className={styles.overlay} onClick={() => setMobileOpen(false)} />
      )}

      {/* Admin Sidebar */}
      <aside className={`${styles.sidebar} ${collapsed ? styles.collapsed : ''} ${mobileOpen ? styles.mobileVisible : ''}`}>
        <div className={styles.brand}>
          {!collapsed ? <Logo height={60} /> : <span className={styles.brandIcon}>⚙️</span>}
          {/* Mobile close button */}
          <button className={styles.mobileCloseBtn} onClick={() => setMobileOpen(false)} aria-label="Close menu">✕</button>
        </div>

        <div className={styles.adminBadge}>
          <div className={styles.avatar}>{user?.name?.[0]?.toUpperCase() || 'A'}</div>
          {!collapsed && (
            <div>
              <p className={styles.adminName}>{user?.name}</p>
              <span className={styles.roleBadge}>Admin</span>
            </div>
          )}
        </div>

        <nav className={styles.nav}>
          {ADMIN_NAV.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `${styles.navItem} ${isActive ? styles.navItemActive : ''}`
              }
            >
              <span className={styles.navIcon}>{item.icon}</span>
              {!collapsed && <span>{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        <div className={styles.sidebarBottom}>
          <button className={styles.collapseBtn} onClick={() => setCollapsed((p) => !p)}>
            {collapsed ? '→' : '←'}
          </button>
          <NavLink to="/" className={styles.backBtn} onClick={() => setMobileOpen(false)}>
            <span>🌐</span>
            {!collapsed && <span>View Site</span>}
          </NavLink>
          <button className={styles.logoutBtn} onClick={handleLogout}>
            <span>🚪</span>
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
