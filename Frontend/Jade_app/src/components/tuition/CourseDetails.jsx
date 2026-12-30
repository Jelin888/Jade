import { formatPrice } from '../../utils/formatPrice';
import Button from '../common/Button';
import styles from './CourseDetails.module.css';

const CourseDetails = ({ course, onEnroll, enrolling }) => {
  if (!course) return null;

  return (
    <div className={styles.wrapper}>
      {/* Header */}
      <div className={styles.header}>
        {course.thumbnail && (
          <img src={course.thumbnail} alt={course.title} className={styles.thumbnail} />
        )}
        <div className={styles.headerContent}>
          <div className={styles.badges}>
            <span className="badge badge-primary">{course.subject}</span>
            {course.level && <span className="badge badge-success">{course.level}</span>}
          </div>
          <h1 className={styles.title}>{course.title}</h1>
          <p className={styles.desc}>{course.description}</p>
          <div className={styles.stats}>
            <div className={styles.stat}><span>🎬</span><span>{course.totalVideos} videos</span></div>
            <div className={styles.stat}><span>⏱</span><span>{course.duration} hrs</span></div>
            <div className={styles.stat}><span>👥</span><span>{course.enrolled} enrolled</span></div>
            <div className={styles.stat}><span>📅</span><span>Updated recently</span></div>
          </div>
        </div>
      </div>

      {/* Purchase Box */}
      <div className={styles.purchaseBox}>
        <div className={styles.priceRow}>
          {course.originalPrice && course.originalPrice > course.price && (
            <span className={styles.originalPrice}>{formatPrice(course.originalPrice)}</span>
          )}
          <span className={styles.price}>
            {course.type === 'free' ? 'Free' : formatPrice(course.price)}
          </span>
        </div>
        <Button variant="primary" size="lg" fullWidth onClick={onEnroll} loading={enrolling}>
          {course.type === 'free' ? 'Enroll for Free' : 'Buy Now'}
        </Button>
        <Button variant="outline" size="lg" fullWidth>Add to Cart</Button>
        <p className={styles.guarantee}>✅ 30-day money-back guarantee</p>
      </div>

      {/* What you'll learn */}
      {course.learningOutcomes?.length > 0 && (
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>What You'll Learn</h2>
          <ul className={styles.outcomeList}>
            {course.learningOutcomes.map((outcome, i) => (
              <li key={i} className={styles.outcome}>✓ {outcome}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Curriculum */}
      {course.videos?.length > 0 && (
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Course Curriculum</h2>
          {course.videos.map((video, i) => (
            <div key={i} className={styles.videoItem}>
              <span className={styles.videoNum}>{i + 1}</span>
              <span className={styles.videoTitle}>{video.title}</span>
              <span className={styles.videoDuration}>{video.duration}</span>
              {video.isFree && <span className="badge badge-success">Free</span>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CourseDetails;
