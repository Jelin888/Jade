import { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/common/Button';
import authService from '../../services/authService';
import { validateEmail } from '../../utils/validators';
import styles from './Auth.module.css';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const err = validateEmail(email);
    if (err) { setError(err); return; }
    try {
      setLoading(true);
      setError('');
      await authService.forgotPassword(email);
      setSent(true);
    } catch (e) {
      setError(e.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.header}>
          <span className={styles.logo}>🔒</span>
          <h1 className={styles.title}>Forgot Password</h1>
          <p className={styles.subtitle}>Enter your email to receive a password reset link</p>
        </div>

        {sent ? (
          <div className={styles.successBox}>
            <span>📧</span>
            <h3>Check your email!</h3>
            <p>We sent a reset link to <strong>{email}</strong>. Check your inbox (and spam).</p>
            <Link to="/auth/login"><Button variant="outline">Back to Login</Button></Link>
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                id="forgot-email"
                className={`form-input ${error ? styles.inputError : ''}`}
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError(''); }}
              />
              {error && <span className={styles.fieldError}>{error}</span>}
            </div>
            <Button variant="primary" size="lg" fullWidth loading={loading} type="submit">Send Reset Link</Button>
          </form>
        )}

        <p className={styles.switchText}>
          Remember your password?{' '}
          <Link to="/auth/login" className={styles.switchLink}>Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default ForgotPassword;
