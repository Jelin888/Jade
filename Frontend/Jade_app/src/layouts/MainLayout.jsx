import { Outlet } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Logo from '../components/common/Logo';
import styles from './MainLayout.module.css';

const Footer = () => (
  <footer className={styles.footer}>
    <div className={`container ${styles.footerInner}`}>
      <div className={styles.footerBrand}>
        <Logo height={80} />
        <p className={styles.footerTagline}>Your gateway to smarter learning</p>
      </div>
      <div className={styles.footerLinks}>
        <h4>Platform</h4>
        <a href="/notes">Notes</a>
        <a href="/tuition">Tuition</a>
        <a href="/about">About</a>
        <a href="/contact">Contact</a>
      </div>
      <div className={styles.footerLinks}>
        <h4>Account</h4>
        <a href="/auth/login">Login</a>
        <a href="/auth/register">Register</a>
        <a href="/student/dashboard">Dashboard</a>
      </div>
      <div className={styles.footerLinks}>
        <h4>Legal</h4>
        <a href="#">Privacy Policy</a>
        <a href="#">Terms of Service</a>
        <a href="#">Refund Policy</a>
      </div>
    </div>
    <div className={styles.footerBottom}>
      <p>© {new Date().getFullYear()} EduJade. All rights reserved.</p>
    </div>
  </footer>
);

const MainLayout = () => {
  return (
    <div className={styles.layout}>
      <Navbar />
      <main className={styles.main}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
