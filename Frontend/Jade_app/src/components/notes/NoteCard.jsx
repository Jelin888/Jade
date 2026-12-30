import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/formatPrice';
import Button from '../common/Button';
import styles from './NoteCard.module.css';

const NoteCard = ({ note }) => {
  const { addToCart, isInCart } = useCart();
  const inCart = isInCart(note._id, 'note');

  return (
    <div className={styles.card}>
      {/* Thumbnail */}
      <div className={styles.thumbnail}>
        <div className={styles.thumbBg}>
          <span className={styles.thumbIcon}>📄</span>
        </div>
        <span className={`${styles.typeBadge} ${note.type === 'free' ? styles.free : styles.paid}`}>
          {note.type === 'free' ? 'Free' : formatPrice(note.price)}
        </span>
      </div>

      {/* Content */}
      <div className={styles.content}>
        <div className={styles.meta}>
          <span className={styles.subject}>{note.subject}</span>
          <span className={styles.class}>
            {note.class?.startsWith('BE') || note.class?.startsWith('ME') ? note.class : `Class ${note.class}`}
          </span>
        </div>
        <h3 className={styles.title}>{note.title}</h3>
        <p className={styles.desc}>{note.description}</p>

        <div className={styles.stats}>
          <span>📥 {note.downloads || 0} downloads</span>
          <span>📄 {note.pages || '?'} pages</span>
        </div>
      </div>

      {/* Actions */}
      <div className={styles.actions}>
        <Link to={`/notes/${note._id}`}>
          <Button variant="outline" size="sm" fullWidth>Preview</Button>
        </Link>
        {note.type === 'free' ? (
          <Button variant="secondary" size="sm" fullWidth>Download Free</Button>
        ) : inCart ? (
          <Button variant="ghost" size="sm" fullWidth disabled>✓ In Cart</Button>
        ) : (
          <Button variant="primary" size="sm" fullWidth onClick={() => addToCart({ ...note, type: 'note' })}>
            Add to Cart
          </Button>
        )}
      </div>
    </div>
  );
};

export default NoteCard;
