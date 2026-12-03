import { Bell, CheckCheck, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import './ModalSheet.css';

export function NotificationsModal({ open, onClose }) {
  const { notifications, markAllNotificationsRead } = useApp();
  if (!open) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="notif-title">
      <div className="modal-sheet">
        <div className="modal-header">
          <div className="modal-title-group">
            <Bell size={18} className="modal-title-icon" aria-hidden="true" />
            <h2 id="notif-title">Notifications</h2>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close notifications">
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <ul className="notif-list">
          {notifications.map((item) => (
            <li key={item.id} className={`notif-item ${item.unread ? 'is-unread' : ''}`}>
              <div className="notif-item-top">
                <strong>{item.title}</strong>
                <span>{item.time}</span>
              </div>
              <p>{item.message}</p>
            </li>
          ))}
        </ul>

        <div className="modal-footer">
          <button
            type="button"
            className="btn btn-secondary modal-full-btn"
            onClick={() => {
              markAllNotificationsRead();
              onClose();
            }}
          >
            <CheckCheck size={16} aria-hidden="true" />
            <span>Mark all as read</span>
          </button>
        </div>
      </div>
    </div>
  );
}
