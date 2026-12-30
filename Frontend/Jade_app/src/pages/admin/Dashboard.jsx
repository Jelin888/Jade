import StatsCard from '../../components/admin/StatsCard';
import DataTable from '../../components/admin/DataTable';
import useFetch from '../../hooks/useFetch';
import { formatPrice } from '../../utils/formatPrice';
import styles from './AdminPages.module.css';

const AdminDashboard = () => {
  const { data, loading } = useFetch('/admin/stats');
  const stats = data?.stats || {
    totalStudents: 1250,
    totalNotes: 84,
    totalCourses: 28,
    totalRevenue: 145800,
    recentOrders: [
      { _id: 'ORD-1001', student: 'Rohan Sharma', item: 'Class 10 Physics Notes', amount: 299, status: 'paid', date: '2026-08-27' },
      { _id: 'ORD-1002', student: 'Ananya Verma', item: 'Class 12 Maths Tuition', amount: 1499, status: 'paid', date: '2026-08-26' },
      { _id: 'ORD-1003', student: 'Vikram Singh', item: 'Class 11 Chemistry Notes', amount: 199, status: 'pending', date: '2026-08-26' },
      { _id: 'ORD-1004', student: 'Pooja Nair', item: 'Class 9 Biology Notes', amount: 149, status: 'paid', date: '2026-08-25' },
    ]
  };

  const columns = ['Order ID', 'Student', 'Item', 'Amount', 'Status', 'Date'];

  return (
    <div className={styles.container}>
      <h1 className={styles.pageTitle}>📊 Admin Dashboard</h1>

      <div className={styles.statsGrid}>
        <StatsCard title="Total Students" value={stats.totalStudents} icon="👥" change="+14%" trend="up" color="primary" />
        <StatsCard title="Published Notes" value={stats.totalNotes} icon="📝" change="+5" trend="up" color="secondary" />
        <StatsCard title="Active Courses" value={stats.totalCourses} icon="🎓" change="+2" trend="up" color="accent" />
        <StatsCard title="Total Revenue" value={formatPrice(stats.totalRevenue)} icon="💰" change="+22%" trend="up" color="warning" />
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Recent Orders</h2>
        <DataTable
          columns={columns}
          data={stats.recentOrders}
          loading={loading}
          renderRow={(order) => (
            <tr key={order._id} className={styles.tableRow}>
              <td className={styles.tdCode}><code>{order._id}</code></td>
              <td className={styles.tdBold}>{order.student}</td>
              <td className={styles.td}>{order.item}</td>
              <td className={styles.tdBold}>{formatPrice(order.amount)}</td>
              <td className={styles.td}>
                <span className={`${styles.statusBadge} ${styles[order.status]}`}>{order.status}</span>
              </td>
              <td className={styles.tdMuted}>{order.date}</td>
            </tr>
          )}
        />
      </div>
    </div>
  );
};

export default AdminDashboard;
