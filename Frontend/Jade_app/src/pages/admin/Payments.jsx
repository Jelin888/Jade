import DataTable from '../../components/admin/DataTable';
import useFetch from '../../hooks/useFetch';
import { formatPrice } from '../../utils/formatPrice';
import styles from './AdminPages.module.css';

const AdminPayments = () => {
  const { data, loading } = useFetch('/admin/payments');
  const payments = data?.payments || [
    { _id: 'PAY-901', razorpayId: 'pay_Nz82Kls92', student: 'Rohan Sharma', amount: 299, status: 'success', date: '2026-08-27' },
    { _id: 'PAY-902', razorpayId: 'pay_Nz82Mps88', student: 'Ananya Verma', amount: 1499, status: 'success', date: '2026-08-26' },
  ];

  const columns = ['Payment ID', 'Razorpay Ref', 'Student', 'Amount', 'Status', 'Date'];

  return (
    <div className={styles.container}>
      <h1 className={styles.pageTitle}>💰 Payment Transactions</h1>
      <DataTable
        columns={columns}
        data={payments}
        loading={loading}
        renderRow={(p) => (
          <tr key={p._id} className={styles.tableRow}>
            <td className={styles.tdCode}><code>{p._id}</code></td>
            <td className={styles.tdCode}><code>{p.razorpayId}</code></td>
            <td className={styles.tdBold}>{p.student}</td>
            <td className={styles.tdBold}>{formatPrice(p.amount)}</td>
            <td className={styles.td}>
              <span className={`${styles.statusBadge} ${styles[p.status]}`}>{p.status}</span>
            </td>
            <td className={styles.tdMuted}>{p.date}</td>
          </tr>
        )}
      />
    </div>
  );
};

export default AdminPayments;
