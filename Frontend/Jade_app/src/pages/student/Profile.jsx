import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/common/Button';
import api from '../../services/api';
import styles from './Profile.module.css';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({ name: user?.name || '', phone: user?.phone || '', bio: user?.bio || '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const { data } = await api.put('/users/profile', form);
      updateUser(data.user);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch {
      alert('Failed to update profile.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>👤 My Profile</h1>

      <div className={styles.layout}>
        {/* Avatar card */}
        <div className={styles.avatarCard}>
          <div className={styles.avatar}>{user?.name?.[0]?.toUpperCase()}</div>
          <h2 className={styles.name}>{user?.name}</h2>
          <p className={styles.email}>{user?.email}</p>
          <span className={styles.roleBadge}>{user?.role}</span>
          <p className={styles.joined}>Joined {new Date(user?.createdAt).toLocaleDateString()}</p>
        </div>

        {/* Edit form */}
        <div className={styles.formCard}>
          <h2 className={styles.formTitle}>Edit Profile</h2>
          {success && <div className={styles.successMsg}>✅ Profile updated successfully!</div>}
          <form className={styles.form} onSubmit={handleSave}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input className="form-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <input className="form-input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Bio</label>
              <textarea className="form-input" rows={4} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} style={{ resize: 'vertical' }} />
            </div>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input className="form-input" value={user?.email} disabled style={{ opacity: 0.6, cursor: 'not-allowed' }} />
              <small style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Email cannot be changed.</small>
            </div>
            <Button variant="primary" size="lg" loading={loading} type="submit">Save Changes</Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
