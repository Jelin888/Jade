import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import Button from '../components/common/Button';
import { formatPrice } from '../utils/formatPrice';
import api from '../services/api';
import styles from './Cart.module.css';

const Cart = () => {
  const { cartItems, removeFromCart, clearCart, cartTotal } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleCheckout = async () => {
    if (!user) {
      navigate('/auth/login');
      return;
    }

    try {
      setLoading(true);
      setError('');
      
      // Create orders for all cart items
      for (const item of cartItems) {
        await api.post('/orders', {
          itemType: item.type || 'note',
          item: item._id,
          itemName: item.title,
          amount: item.price || 0,
        });
      }

      clearCart();
      setSuccess(true);
      setTimeout(() => {
        navigate('/student/orders');
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Checkout failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="container" style={{ padding: '6rem 1rem', textAlign: 'center' }}>
        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
          Order Placed Successfully!
        </h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
          Redirecting to your orders dashboard...
        </p>
        <Button variant="primary" onClick={() => navigate('/student/orders')}>View My Orders</Button>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className="container">
        <h1 className={styles.title}>🛒 Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <div className={styles.emptyState}>
            <span className={styles.emptyIcon}>🛍️</span>
            <h3>Your cart is empty</h3>
            <p>Looks like you haven't added any notes or courses to your cart yet.</p>
            <div className={styles.emptyBtns}>
              <Link to="/notes">
                <Button variant="primary">Explore Notes</Button>
              </Link>
              <Link to="/tuition">
                <Button variant="outline">Browse Courses</Button>
              </Link>
            </div>
          </div>
        ) : (
          <div className={styles.layout}>
            {/* Items List */}
            <div className={styles.itemsList}>
              {cartItems.map((item) => (
                <div key={`${item.type}-${item._id}`} className={styles.cartItem}>
                  <div className={styles.itemIcon}>
                    {item.type === 'course' ? '🎓' : '📄'}
                  </div>
                  <div className={styles.itemInfo}>
                    <h3 className={styles.itemTitle}>{item.title}</h3>
                    <div className={styles.itemMeta}>
                      <span className="badge badge-primary">{item.subject || 'Study Material'}</span>
                      <span className="badge">{item.class ? `Class ${item.class}` : 'All Classes'}</span>
                    </div>
                  </div>
                  <div className={styles.itemPrice}>
                    {formatPrice(item.price)}
                  </div>
                  <button
                    className={styles.removeBtn}
                    onClick={() => removeFromCart(item._id, item.type)}
                    title="Remove item"
                  >
                    🗑️
                  </button>
                </div>
              ))}
            </div>

            {/* Summary Box */}
            <div className={styles.summaryCard}>
              <h2 className={styles.summaryTitle}>Order Summary</h2>
              {error && <div className={styles.errorMsg}>⚠️ {error}</div>}

              <div className={styles.summaryRow}>
                <span>Subtotal ({cartItems.length} items)</span>
                <span>{formatPrice(cartTotal)}</span>
              </div>
              <div className={styles.summaryRow}>
                <span>Platform Fee</span>
                <span className={styles.freeLabel}>FREE</span>
              </div>
              <div className={styles.divider} />
              <div className={styles.totalRow}>
                <span>Total Amount</span>
                <span className={styles.totalPrice}>{formatPrice(cartTotal)}</span>
              </div>

              <Button
                variant="primary"
                size="lg"
                fullWidth
                loading={loading}
                onClick={handleCheckout}
              >
                {user ? 'Proceed to Checkout →' : 'Login to Checkout →'}
              </Button>

              <button className={styles.clearBtn} onClick={clearCart}>
                Clear Cart
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
