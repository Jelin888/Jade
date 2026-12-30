import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';
import useFetch from '../../hooks/useFetch';
import styles from './Dashboard.module.css';

const StatBox = ({ icon, label, value, to }) => (
  <Link to={to} className={styles.statBox}>
    <span className={styles.statIcon}>{icon}</span>
    <span className={styles.statValue}>{value ?? '—'}</span>
    <span className={styles.statLabel}>{label}</span>
  </Link>
);

const StudentDashboard = () => {
  const { user } = useAuth();
  const { data } = useFetch('/student/stats');
  const stats = data?.stats || {};

  return (
    <div className={styles.page}>
      {/* Welcome */}
      <div className={styles.welcome}>
        <div>
          <p className={styles.welcomeLabel}>Good day 👋</p>
          <h1 className={styles.welcomeName}>{user?.name}</h1>
          <p className={styles.welcomeSub}>Keep up the great work! Your learning journey is in progress.</p>
        </div>
        <div className={styles.welcomeAvatar}>{user?.name?.[0]?.toUpperCase()}</div>
      </div>

      {/* Stats */}
      <div className={styles.statsGrid}>
        <StatBox icon="📚" label="Purchased Notes" value={stats.purchasedNotes} to="/student/library" />
        <StatBox icon="🎥" label="Enrolled Courses" value={stats.enrolledCourses} to="/tuition/my-courses" />
        <StatBox icon="📦" label="Total Orders" value={stats.totalOrders} to="/student/orders" />
        <StatBox icon="💳" label="Total Spent" value={stats.totalSpent ? `₹${stats.totalSpent}` : '₹0'} to="/student/payments" />
      </div>

      {/* Recent Activity */}
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Recent Activity</h2>
        {stats.recentOrders?.length > 0 ? (
          <div className={styles.activityList}>
            {stats.recentOrders.map((order) => (
              <div key={order._id} className={styles.activityItem}>
                <span className={styles.activityIcon}>{order.type === 'note' ? '📄' : '🎥'}</span>
                <div className={styles.activityInfo}>
                  <p className={styles.activityName}>{order.itemName}</p>
                  <p className={styles.activityDate}>{new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
                <span className={`${styles.activityStatus} ${order.status === 'paid' ? styles.paid : ''}`}>
                  {order.status}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className={styles.emptyActivity}>
            <span>📭</span>
            <p>No recent activity. Start by browsing notes or courses!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;
