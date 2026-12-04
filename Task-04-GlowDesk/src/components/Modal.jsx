import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

export default function Modal({ isOpen, onClose, title, subtitle, size = 'md', children, footer }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onClose?.();
    };

    const handlePointerDown = (e) => {
      if (e.target === dialog) {
        const rect = dialog.getBoundingClientRect();
        const outside =
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom;
        if (outside) {
          dialog.close();
        }
      }
    };

    dialog.addEventListener('close', handleClose);
    dialog.addEventListener('pointerdown', handlePointerDown);
    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [onClose]);

  const sizeClass =
    size === 'wide' ? 'gd-dialog-wide' : size === 'sm' ? 'gd-dialog-sm' : '';

  return (
    <dialog
      ref={dialogRef}
      className={`gd-dialog ${sizeClass}`}
      aria-labelledby="gd-modal-heading"
    >
      <div className="gd-modal-head">
        <div>
          <h2 id="gd-modal-heading" className="gd-modal-title">
            {title}
          </h2>
          {subtitle && (
            <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: 2 }}>
              {subtitle}
            </p>
          )}
        </div>
        <button
          type="button"
          className="gd-icon-btn"
          aria-label="Close modal"
          onClick={onClose}
        >
          <X size={18} />
        </button>
      </div>
      <div className="gd-modal-body">{children}</div>
      {footer && <div className="gd-modal-foot">{footer}</div>}
    </dialog>
  );
}
