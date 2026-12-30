import useFetch from '../../hooks/useFetch';
import Loader from '../../components/common/Loader';
import { formatPrice } from '../../utils/formatPrice';
import styles from './Payments.module.css';

const StudentPayments = () => {
  const { data, loading } = useFetch('/payments/history');
  const payments = data?.payments || [];

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>💳 Payment History</h1>
      {loading ? <Loader text="Loading payments..." /> :
       payments.length === 0 ? (
         <div className={styles.empty}><span>💳</span><p>No payments made yet.</p></div>
       ) : (
         <div className={styles.list}>
           {payments.map((p) => (
             <div key={p._id} className={styles.paymentCard}>
               <div className={styles.paymentInfo}>
                 <p className={styles.paymentId}>Payment ID: <code>{p.razorpayPaymentId || p._id}</code></p>
                 <p className={styles.paymentDate}>{new Date(p.createdAt).toLocaleString()}</p>
               </div>
               <div className={styles.paymentRight}>
                 <span className={styles.amount}>{formatPrice(p.amount)}</span>
                 <span className={`${styles.status} ${p.status === 'success' ? styles.success : styles.failed}`}>{p.status}</span>
               </div>
             </div>
           ))}
         </div>
       )}
    </div>
  );
};

export default StudentPayments;
