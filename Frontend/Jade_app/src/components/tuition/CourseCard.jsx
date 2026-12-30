import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/formatPrice';
import Button from '../common/Button';
import styles from './CourseCard.module.css';

const CourseCard = ({ course }) => {
  const { addToCart, isInCart } = useCart();
  const inCart = isInCart(course._id, 'course');

  return (
    <div className={styles.card}>
      {/* Thumbnail */}
      <div className={styles.thumbnail}>
        {course.thumbnail ? (
          <img src={course.thumbnail} alt={course.title} className={styles.thumbImg} />
        ) : (
          <div className={styles.thumbPlaceholder}>
            <span>🎥</span>
          </div>
        )}
        <div className={styles.overlay}>
          <span className={styles.playBtn}>▶</span>
        </div>
        <span className={`${styles.priceBadge} ${course.type === 'free' ? styles.free : ''}`}>
          {course.type === 'free' ? 'Free' : formatPrice(course.price)}
        </span>
      </div>

      {/* Body */}
      <div className={styles.body}>
        <div className={styles.meta}>
          <span className={styles.subject}>{course.subject}</span>
          {course.level && <span className={styles.level}>{course.level}</span>}
        </div>
        <h3 className={styles.title}>{course.title}</h3>
        <p className={styles.desc}>{course.description}</p>

        <div className={styles.stats}>
          <span>🎬 {course.totalVideos || 0} videos</span>
          <span>⏱ {course.duration || '?'} hrs</span>
          <span>👥 {course.enrolled || 0} enrolled</span>
        </div>

        {/* Rating */}
        {course.rating && (
          <div className={styles.rating}>
            {'★'.repeat(Math.round(course.rating))}{'☆'.repeat(5 - Math.round(course.rating))}
            <span className={styles.ratingNum}>{course.rating.toFixed(1)}</span>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className={styles.footer}>
        <Link to={`/tuition/${course._id}`}>
          <Button variant="outline" size="sm" fullWidth>View Details</Button>
        </Link>
        {course.type === 'free' ? (
          <Button variant="secondary" size="sm" fullWidth>Enroll Free</Button>
        ) : inCart ? (
          <Button variant="ghost" size="sm" fullWidth disabled>✓ In Cart</Button>
        ) : (
          <Button variant="primary" size="sm" fullWidth onClick={() => addToCart({ ...course, type: 'course' })}>
            Add to Cart
          </Button>
        )}
      </div>
    </div>
  );
};

export default CourseCard;
