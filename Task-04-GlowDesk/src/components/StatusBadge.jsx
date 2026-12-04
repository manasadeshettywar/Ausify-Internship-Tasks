const STATUS_VARIANT_MAP = {
  // Stock statuses
  'In Stock': 'success',
  'Low Stock': 'warning',
  'Out of Stock': 'error',
  // Order statuses
  Delivered: 'success',
  Shipped: 'info',
  Processing: 'warning',
  Cancelled: 'error',
  // Payment statuses
  Paid: 'success',
  Pending: 'warning',
  Refunded: 'neutral',
  // Customer statuses
  VIP: 'info',
  Active: 'success',
  New: 'warning',
};

export default function StatusBadge({ status }) {
  const variant = STATUS_VARIANT_MAP[status] || 'neutral';
  return (
    <span className={`gd-badge gd-badge-${variant}`}>
      <span className="gd-badge-dot" aria-hidden="true" />
      {status}
    </span>
  );
}
