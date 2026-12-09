import { useEffect, useRef } from 'react';
import { Clock, MapPin, Package, ShieldCheck, User, X } from 'lucide-react';
import { formatDateTime, formatTimeRemaining, getStatusTone } from '../../utils/dateTime';
import { StatusPill } from './StatusPill';
import './DonationDetailDialog.css';

export function DonationDetailDialog({
  donation,
  onClose,
  primaryActionLabel,
  onPrimaryAction,
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (donation && !dialog.open) {
      dialog.showModal();
    } else if (!donation && dialog.open) {
      dialog.close();
    }
  }, [donation]);

  const handleNativeClose = () => {
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className="detail-dialog"
      onClose={handleNativeClose}
      aria-labelledby="detail-dialog-title"
    >
      {donation ? (
        <div className="detail-dialog__content">
          <header className="detail-dialog__header">
            <div className="detail-dialog__badges">
              <StatusPill tone="sage">{donation.category}</StatusPill>
              <StatusPill tone={getStatusTone(donation.status)}>{donation.status}</StatusPill>
            </div>
            <button
              type="button"
              className="detail-dialog__close"
              onClick={onClose}
              aria-label="Close donation details"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </header>

          <h2 id="detail-dialog-title" className="detail-dialog__title">
            {donation.foodName}
          </h2>
          <p className="detail-dialog__donor">Donated by {donation.donorName}</p>

          <p className="detail-dialog__desc">{donation.description}</p>

          <dl className="detail-dialog__meta">
            <div className="detail-dialog__meta-item">
              <dt>
                <Package size={15} aria-hidden="true" />
                Quantity
              </dt>
              <dd>{donation.quantity}</dd>
            </div>

            <div className="detail-dialog__meta-item">
              <dt>
                <Clock size={15} aria-hidden="true" />
                Prepared
              </dt>
              <dd>{formatDateTime(donation.preparationTime)}</dd>
            </div>

            <div className="detail-dialog__meta-item">
              <dt>
                <Clock size={15} aria-hidden="true" />
                Pickup Window Ends
              </dt>
              <dd>
                {formatDateTime(donation.expiryTime)} ({formatTimeRemaining(donation.expiryTime)})
              </dd>
            </div>

            <div className="detail-dialog__meta-item">
              <dt>
                <MapPin size={15} aria-hidden="true" />
                Pickup Address
              </dt>
              <dd>{donation.pickupAddress}</dd>
            </div>

            {donation.acceptedByNgoName ? (
              <div className="detail-dialog__meta-item">
                <dt>
                  <ShieldCheck size={15} aria-hidden="true" />
                  Receiving NGO
                </dt>
                <dd>
                  {donation.acceptedByNgoName}
                  {donation.deliveryAddress ? ` — ${donation.deliveryAddress}` : ''}
                </dd>
              </div>
            ) : null}

            {donation.assignedVolunteerName ? (
              <div className="detail-dialog__meta-item">
                <dt>
                  <User size={15} aria-hidden="true" />
                  Assigned Volunteer
                </dt>
                <dd>{donation.assignedVolunteerName}</dd>
              </div>
            ) : null}
          </dl>

          <footer className="detail-dialog__footer">
            <button type="button" className="btn btn--secondary" onClick={onClose}>
              Close
            </button>
            {primaryActionLabel && onPrimaryAction ? (
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => onPrimaryAction(donation.id)}
              >
                {primaryActionLabel}
              </button>
            ) : null}
          </footer>
        </div>
      ) : null}
    </dialog>
  );
}
