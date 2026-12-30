import { NavLink } from 'react-router-dom';
import { ADMIN_NAV } from '../../utils/constants';
import styles from './Sidebar.module.css';

const Sidebar = ({ collapsed }) => (
  <nav className={`${styles.sidebar} ${collapsed ? styles.collapsed : ''}`}>
    {ADMIN_NAV.map((item) => (
      <NavLink
        key={item.path}
        to={item.path}
        className={({ isActive }) => `${styles.item} ${isActive ? styles.active : ''}`}
      >
        <span className={styles.icon}>{item.icon}</span>
        {!collapsed && <span className={styles.label}>{item.label}</span>}
      </NavLink>
    ))}
  </nav>
);

export default Sidebar;
