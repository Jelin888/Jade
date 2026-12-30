import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/common/Button';
import { validateEmail, validatePassword, validateName, validatePhone } from '../../utils/validators';
import styles from './Auth.module.css';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  const validate = () => {
    const e = {};
    const nameErr  = validateName(form.name);     if (nameErr) e.name = nameErr;
    const emailErr = validateEmail(form.email);    if (emailErr) e.email = emailErr;
    const phoneErr = validatePhone(form.phone);    if (phoneErr) e.phone = phoneErr;
    const passErr  = validatePassword(form.password); if (passErr) e.password = passErr;
    if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    try {
      setLoading(true);
      setServerError('');
      await register(form);
      navigate('/student/dashboard');
    } catch (err) {
      setServerError(err.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const field = (key, type = 'text', placeholder = '') => (
    <div className="form-group">
      <label className="form-label">{key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}</label>
      <input
        id={`register-${key}`}
        className={`form-input ${errors[key] ? styles.inputError : ''}`}
        type={type}
        placeholder={placeholder}
        value={form[key]}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
      />
      {errors[key] && <span className={styles.fieldError}>{errors[key]}</span>}
    </div>
  );

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.header}>
          <span className={styles.logo}>🎓</span>
          <h1 className={styles.title}>Create your account</h1>
          <p className={styles.subtitle}>Join thousands of students learning every day</p>
        </div>

        {serverError && <div className={styles.errorBanner}>{serverError}</div>}

        <form className={styles.form} onSubmit={handleSubmit}>
          {field('name', 'text', 'Your full name')}
          {field('email', 'email', 'you@example.com')}
          {field('phone', 'tel', '10-digit mobile number')}
          {field('password', 'password', '••••••••')}
          {field('confirmPassword', 'password', '••••••••')}

          <Button variant="primary" size="lg" fullWidth loading={loading} type="submit">Create Account</Button>
        </form>

        <p className={styles.switchText}>
          Already have an account?{' '}
          <Link to="/auth/login" className={styles.switchLink}>Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
