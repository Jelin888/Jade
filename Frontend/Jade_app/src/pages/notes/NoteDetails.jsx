import { useParams, useNavigate } from 'react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import useFetch from '../../hooks/useFetch';
import Loader from '../../components/common/Loader';
import Button from '../../components/common/Button';
import { formatPrice } from '../../utils/formatPrice';
import styles from './NoteDetails.module.css';

const NoteDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, isInCart } = useCart();
  const { user } = useAuth();
  const { data, loading, error } = useFetch(`/notes/${id}`);
  const note = data?.note;

  if (loading) return <Loader fullScreen />;
  if (error || !note) {
    return (
      <div className="container" style={{ padding: '8rem 0', textAlign: 'center' }}>
        ⚠️ Note not found.
        <div style={{ marginTop: '1rem' }}>
          <Button variant="primary" onClick={() => navigate('/notes')}>Back to Notes</Button>
        </div>
      </div>
    );
  }

  const inCart = isInCart(note._id, 'note');

  const handleDownload = () => {
    const fileTarget = note.fileUrl || '/uploads/sample_notes.pdf';
    window.open(fileTarget, '_blank');
  };

  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.layout}>
          {/* Left: Details */}
          <div className={styles.main}>
            <div className={styles.badges}>
              <span className="badge badge-primary">{note.subject}</span>
              <span className="badge">Class {note.class}</span>
            </div>
            <h1 className={styles.title}>{note.title}</h1>
            <p className={styles.desc}>{note.description}</p>

            <div className={styles.stats}>
              <div className={styles.stat}><span>📄</span><span>{note.pages || 1} pages</span></div>
              <div className={styles.stat}><span>📥</span><span>{note.downloads || 0} downloads</span></div>
              <div className={styles.stat}><span>🕒</span><span>Updated recently</span></div>
            </div>

            <div className={styles.preview}>
              <h2 className={styles.previewTitle}>Preview Note</h2>
              <div className={styles.previewBox}>
                <span style={{ fontSize: '4rem' }}>📄</span>
                <p>Full study note document available</p>
                <Button variant="outline" onClick={handleDownload}>View Sample Pages</Button>
              </div>
            </div>

            {note.topics?.length > 0 && (
              <div className={styles.topics}>
                <h2 className={styles.previewTitle}>Topics Covered</h2>
                <ul className={styles.topicList}>
                  {note.topics.map((t, i) => <li key={i}>✓ {t}</li>)}
                </ul>
              </div>
            )}
          </div>

          {/* Right: Purchase */}
          <div className={styles.purchaseCard}>
            <div className={styles.thumbIcon}>📄</div>
            <div className={styles.priceRow}>
              {note.type === 'free' || note.price === 0 ? (
                <span className={styles.freeLabel}>Free Download</span>
              ) : (
                <span className={styles.price}>{formatPrice(note.price)}</span>
              )}
            </div>

            {note.type === 'free' || note.price === 0 ? (
              <Button variant="secondary" size="lg" fullWidth onClick={handleDownload}>
                📥 Download Now
              </Button>
            ) : user ? (
              inCart ? (
                <Button variant="ghost" size="lg" fullWidth disabled>✓ Already in Cart</Button>
              ) : (
                <Button variant="primary" size="lg" fullWidth onClick={() => addToCart({ ...note, type: 'note' })}>
                  🛒 Add to Cart
                </Button>
              )
            ) : (
              <Button variant="primary" size="lg" fullWidth onClick={() => navigate('/auth/login')}>
                Login to Purchase
              </Button>
            )}

            <div className={styles.features}>
              <p>✅ Instant digital delivery</p>
              <p>✅ PDF format, print-ready</p>
              <p>✅ Curriculum-aligned content</p>
              <p>✅ 30-day refund guarantee</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NoteDetails;
