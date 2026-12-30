import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { STUDENT_NAV } from '../utils/constants';
import Logo from '../components/common/Logo';
import styles from './StudentLayout.module.css';

const StudentLayout = () => {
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
        <div className={styles.mobileAvatar}>{user?.name?.[0]?.toUpperCase() || '👤'}</div>
      </div>

      {/* Overlay */}
      {mobileOpen && (
        <div className={styles.overlay} onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`${styles.sidebar} ${collapsed ? styles.collapsed : ''} ${mobileOpen ? styles.mobileVisible : ''}`}>
        {/* Brand */}
        <div className={styles.brand}>
          {!collapsed ? <Logo height={60} /> : <span className={styles.brandIcon}>💎</span>}
          <button className={styles.mobileCloseBtn} onClick={() => setMobileOpen(false)} aria-label="Close menu">✕</button>
        </div>

        {/* User Info */}
        <div className={styles.userInfo}>
          <div className={styles.avatar}>{user?.name?.[0]?.toUpperCase() || '👤'}</div>
          {!collapsed && (
            <div className={styles.userDetails}>
              <p className={styles.userName}>{user?.name}</p>
              <p className={styles.userRole}>Student</p>
            </div>
          )}
        </div>

        {/* Nav Items */}
        <nav className={styles.nav}>
          {STUDENT_NAV.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `${styles.navItem} ${isActive ? styles.navItemActive : ''}`
              }
            >
              <span className={styles.navIcon}>{item.icon}</span>
              {!collapsed && <span className={styles.navLabel}>{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Bottom: Collapse & Logout */}
        <div className={styles.sidebarBottom}>
          <button className={styles.collapseBtn} onClick={() => setCollapsed((p) => !p)}>
            {collapsed ? '→' : '←'}
          </button>
          <button className={styles.logoutBtn} onClick={handleLogout}>
            <span>🚪</span>
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
};

export default StudentLayout;
