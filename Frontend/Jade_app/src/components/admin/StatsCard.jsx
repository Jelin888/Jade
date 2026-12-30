import styles from './StatsCard.module.css';

/**
 * @param {string} title
 * @param {string|number} value
 * @param {string} icon
 * @param {string} change - e.g. "+12%" or "-5%"
 * @param {'up'|'down'} trend
 * @param {string} color - 'primary' | 'secondary' | 'accent' | 'warning'
 */
const StatsCard = ({ title, value, icon, change, trend = 'up', color = 'primary' }) => (
  <div className={`${styles.card} ${styles[color]}`}>
    <div className={styles.top}>
      <div className={styles.iconWrap}>{icon}</div>
      {change && (
        <span className={`${styles.change} ${trend === 'up' ? styles.up : styles.down}`}>
          {trend === 'up' ? '↑' : '↓'} {change}
        </span>
      )}
    </div>
    <div className={styles.value}>{value}</div>
    <div className={styles.title}>{title}</div>
  </div>
);

export default StatsCard;
