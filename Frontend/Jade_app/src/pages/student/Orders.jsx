import useFetch from '../../hooks/useFetch';
import Loader from '../../components/common/Loader';
import { formatPrice } from '../../utils/formatPrice';
import styles from './Orders.module.css';

const StudentOrders = () => {
  const { data, loading } = useFetch('/orders');
  const orders = data?.orders || [];

  const statusColor = (s) => ({ paid: styles.statusPaid, pending: styles.statusPending, failed: styles.statusFailed }[s] || '');

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>📦 My Orders</h1>
      {loading ? <Loader text="Loading orders..." /> :
       orders.length === 0 ? (
         <div className={styles.empty}><span>📭</span><p>No orders yet.</p></div>
       ) : (
         <div className={styles.list}>
           {orders.map((order) => (
             <div key={order._id} className={styles.orderCard}>
               <div className={styles.orderIcon}>{order.type === 'note' ? '📄' : '🎥'}</div>
               <div className={styles.orderInfo}>
                 <p className={styles.orderName}>{order.itemName}</p>
                 <p className={styles.orderId}>Order ID: {order._id}</p>
                 <p className={styles.orderDate}>{new Date(order.createdAt).toLocaleDateString()}</p>
               </div>
               <div className={styles.orderRight}>
                 <span className={styles.orderAmount}>{formatPrice(order.amount)}</span>
                 <span className={`${styles.status} ${statusColor(order.status)}`}>{order.status}</span>
               </div>
             </div>
           ))}
         </div>
       )}
    </div>
  );
};

export default StudentOrders;
