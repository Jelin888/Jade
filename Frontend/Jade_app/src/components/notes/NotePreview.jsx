import styles from './NotePreview.module.css';
import Button from '../common/Button';

const NotePreview = ({ note, onClose }) => {
  if (!note) return null;

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>{note.title}</h2>
          <p className={styles.meta}>{note.subject} · Class {note.class}</p>
        </div>
        <Button variant="ghost" size="sm" onClick={onClose}>✕ Close</Button>
      </div>

      <div className={styles.body}>
        {/* PDF viewer placeholder — replace with react-pdf in production */}
        <div className={styles.pdfPlaceholder}>
          <span className={styles.pdfIcon}>📄</span>
          <p>PDF preview would render here.</p>
          <p className={styles.hint}>Integrate <code>react-pdf</code> for live preview.</p>
        </div>
      </div>

      <div className={styles.footer}>
        <p className={styles.pages}>{note.pages} pages</p>
        <Button variant="primary">Get Full Access</Button>
      </div>
    </div>
  );
};

export default NotePreview;
