import styles from './Loader.module.css';

/**
 * @param {boolean} fullScreen - Center the loader in the full viewport
 * @param {string}  size       - 'sm' | 'md' | 'lg'
 * @param {string}  text       - Optional loading text
 */
const Loader = ({ fullScreen = false, size = 'md', text = '' }) => {
  const wrapper = fullScreen ? styles.fullScreen : styles.inline;

  return (
    <div className={wrapper}>
      <div className={`${styles.spinner} ${styles[size]}`}>
        <div className={styles.ring} />
        <div className={styles.ring2} />
      </div>
      {text && <p className={styles.text}>{text}</p>}
    </div>
  );
};

export default Loader;
