import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import Logo from './Logo';
import Button from './Button';
import styles from './Navbar.module.css';
import { NAV_LINKS } from '../../utils/constants';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        {/* Logo */}
        <Logo className={styles.logoImg} />

        {/* Desktop Nav */}
        <nav className={styles.navLinks}>
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.active : ''}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Actions */}
        <div className={styles.actions}>
          {/* Cart */}
          <button className={styles.cartBtn} onClick={() => navigate('/cart')} aria-label="Cart">
            🛒
            {cartCount > 0 && <span className={styles.cartBadge}>{cartCount}</span>}
          </button>

          {user ? (
            <div className={styles.userMenu}>
              <button
                className={styles.avatar}
                onClick={() => setDropdownOpen((p) => !p)}
                aria-label="User menu"
              >
                {user.name?.[0]?.toUpperCase() || '👤'}
              </button>
              {dropdownOpen && (
                <div className={styles.dropdown}>
                  <p className={styles.dropdownName}>{user.name}</p>
                  <p className={styles.dropdownEmail}>{user.email}</p>
                  <div className={styles.dropdownDivider} />
                  <Link
                    to={user.role === 'admin' ? '/admin/dashboard' : '/student/dashboard'}
                    className={styles.dropdownItem}
                    onClick={() => setDropdownOpen(false)}
                  >
                    Dashboard
                  </Link>
                  <Link to="/student/profile" className={styles.dropdownItem} onClick={() => setDropdownOpen(false)}>
                    Profile
                  </Link>
                  <div className={styles.dropdownDivider} />
                  <button className={`${styles.dropdownItem} ${styles.logoutItem}`} onClick={handleLogout}>
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className={styles.authBtns}>
              <Button variant="ghost" size="sm" onClick={() => navigate('/auth/login')}>Login</Button>
              <Button variant="primary" size="sm" onClick={() => navigate('/auth/register')}>Sign Up</Button>
            </div>
          )}

          {/* Mobile Hamburger */}
          <button
            className={styles.hamburger}
            onClick={() => setMenuOpen((p) => !p)}
            aria-label="Toggle menu"
          >
            <span className={`${styles.bar} ${menuOpen ? styles.bar1Open : ''}`} />
            <span className={`${styles.bar} ${menuOpen ? styles.bar2Open : ''}`} />
            <span className={`${styles.bar} ${menuOpen ? styles.bar3Open : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`${styles.mobileMenu} ${menuOpen ? styles.mobileOpen : ''}`}>
        {NAV_LINKS.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              `${styles.mobileLink} ${isActive ? styles.mobileLinkActive : ''}`
            }
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </NavLink>
        ))}
        {!user && (
          <div className={styles.mobileAuthBtns}>
            <Button variant="outline" fullWidth onClick={() => { navigate('/auth/login'); setMenuOpen(false); }}>Login</Button>
            <Button variant="primary" fullWidth onClick={() => { navigate('/auth/register'); setMenuOpen(false); }}>Sign Up</Button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
