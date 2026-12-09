/**
 * Date/time formatting and donation form validation helpers.
 */

export function formatDateTime(value) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat('en-IN', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(date);
}

export function formatTimeRemaining(expiryValue) {
  if (!expiryValue) return 'No expiry set';
  const expiryMs = new Date(expiryValue).getTime();
  if (Number.isNaN(expiryMs)) return 'Invalid time';
  const diffMs = expiryMs - Date.now();
  if (diffMs <= 0) return 'Window elapsed';
  const totalMinutes = Math.round(diffMs / 60000);
  if (totalMinutes < 60) return `${totalMinutes}m remaining`;
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  return mins > 0 ? `${hours}h ${mins}m left` : `${hours}h left`;
}

export function toInputDateTime(dateObj = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${dateObj.getFullYear()}-${pad(dateObj.getMonth() + 1)}-${pad(dateObj.getDate())}T${pad(
    dateObj.getHours(),
  )}:${pad(dateObj.getMinutes())}`;
}

export function deriveAreaFromAddress(address) {
  const lower = String(address || '').toLowerCase();
  if (lower.includes('indiranagar')) return 'Indiranagar';
  if (lower.includes('koramangala') || lower.includes('hsr')) return 'Koramangala';
  if (lower.includes('jayanagar')) return 'Jayanagar';
  if (lower.includes('malleshwaram')) return 'Malleshwaram';
  if (lower.includes('church street') || lower.includes('residency') || lower.includes('mg road')) {
    return 'Central / MG Road';
  }
  const parts = String(address || '')
    .split(',')
    .map((p) => p.trim())
    .filter(Boolean);
  if (parts.length >= 2) {
    return parts[parts.length - 2];
  }
  return 'Local Area';
}

export function validateDonationForm(values) {
  const errors = {};

  if (!values.foodName || values.foodName.trim().length < 3) {
    errors.foodName = 'Enter a food name of at least 3 characters.';
  }

  if (!values.category || !values.category.trim()) {
    errors.category = 'Select a food category.';
  }

  if (!values.quantity || values.quantity.trim().length < 2) {
    errors.quantity = 'Specify quantity (for example, "25 meal boxes" or "12 kg").';
  }

  if (!values.preparationTime) {
    errors.preparationTime = 'Enter when the food was prepared.';
  }

  if (!values.expiryTime) {
    errors.expiryTime = 'Enter the safe pickup expiry time.';
  } else if (values.preparationTime) {
    const prepMs = new Date(values.preparationTime).getTime();
    const expMs = new Date(values.expiryTime).getTime();
    if (!Number.isNaN(prepMs) && !Number.isNaN(expMs) && expMs <= prepMs) {
      errors.expiryTime = 'Expiry time must be later than the preparation time.';
    }
  }

  if (!values.pickupAddress || values.pickupAddress.trim().length < 8) {
    errors.pickupAddress = 'Provide a complete pickup street address and locality.';
  }

  if (!values.description || values.description.trim().length < 10) {
    errors.description = 'Add at least 10 characters describing packaging, dietary type, or handling.';
  }

  return errors;
}

export function getStatusTone(status) {
  switch (status) {
    case 'Available':
      return 'forest';
    case 'Accepted':
      return 'sage';
    case 'Assigned':
      return 'orange';
    case 'Picked Up':
      return 'orange';
    case 'Delivered':
      return 'sage';
    case 'Cancelled':
      return 'neutral';
    default:
      return 'neutral';
  }
}
