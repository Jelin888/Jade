import DataTable from '../../components/admin/DataTable';
import useFetch from '../../hooks/useFetch';
import { formatPrice } from '../../utils/formatPrice';
import styles from './AdminPages.module.css';

const AdminOrders = () => {
  const { data, loading } = useFetch('/admin/orders');
  const orders = data?.orders || [
    { _id: 'ORD-501', student: 'Rohan Sharma', item: 'Class 10 Physics Notes', amount: 299, status: 'paid', date: '2026-08-27' },
    { _id: 'ORD-502', student: 'Ananya Verma', item: 'Class 12 Maths Course', amount: 1499, status: 'paid', date: '2026-08-26' },
  ];

  const columns = ['Order ID', 'Student', 'Item', 'Amount', 'Status', 'Date'];

  return (
    <div className={styles.container}>
      <h1 className={styles.pageTitle}>📦 Orders Overview</h1>
      <DataTable
        columns={columns}
        data={orders}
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
  );
};

export default AdminOrders;
