import { useEffect, useCallback } from 'react';
import Button from './Button';
import styles from './Modal.module.css';

/**
 * @param {boolean}         isOpen
 * @param {function}        onClose
 * @param {string}          title
 * @param {React.ReactNode} children
 * @param {'sm'|'md'|'lg'|'xl'} size
 * @param {boolean}         hideFooter
 * @param {string}          confirmText
 * @param {function}        onConfirm
 * @param {boolean}         confirmLoading
 * @param {'primary'|'danger'} confirmVariant
 */
const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
  hideFooter = false,
  confirmText = 'Confirm',
  onConfirm,
  confirmLoading = false,
  confirmVariant = 'primary',
}) => {
  const handleKeyDown = useCallback(
    (e) => { if (e.key === 'Escape') onClose(); },
    [onClose]
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, handleKeyDown]);

  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onClose} role="dialog" aria-modal="true">
      <div
        className={`${styles.modal} ${styles[size]}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className={styles.header}>
          <h3 className={styles.title}>{title}</h3>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close modal">
            ✕
          </button>
        </div>

        {/* Body */}
        <div className={styles.body}>{children}</div>

        {/* Footer */}
        {!hideFooter && (
          <div className={styles.footer}>
            <Button variant="ghost" onClick={onClose}>Cancel</Button>
            {onConfirm && (
              <Button variant={confirmVariant} onClick={onConfirm} loading={confirmLoading}>
                {confirmText}
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Modal;
