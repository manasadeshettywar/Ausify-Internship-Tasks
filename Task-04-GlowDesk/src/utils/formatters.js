/**
 * Format a numeric value as Indian Rupees (₹8,45,600)
 */
export function formatINR(amount) {
  const num = Number(amount) || 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(num);
}

/**
 * Format compact numbers or counts with Indian grouping
 */
export function formatNumber(value) {
  const num = Number(value) || 0;
  return new Intl.NumberFormat('en-IN').format(num);
}

/**
 * Format ISO date string (YYYY-MM-DD) into readable editorial date (04 Dec 2026)
 */
export function formatDate(dateStr) {
  if (!dateStr) return '—';
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

/**
 * Format current header date display
 */
export function formatFullDate(date = new Date()) {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

/**
 * Derive stock status string from stock quantity and threshold
 */
export function getStockStatus(stock, threshold = 15) {
  const qty = Number(stock) || 0;
  if (qty <= 0) return 'Out of Stock';
  if (qty <= threshold) return 'Low Stock';
  return 'In Stock';
}

/**
 * Extract initials from a person's full name
 */
export function getInitials(name = '') {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

/**
 * Generate a clean SVG placeholder data URI if a custom product image URL fails to load
 */
export const FALLBACK_PRODUCT_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'%3E%3Crect width='120' height='120' rx='16' fill='%23F1DDE1'/%3E%3Ccircle cx='60' cy='54' r='20' fill='%23C78391' opacity='0.35'/%3E%3Crect x='46' y='44' width='28' height='36' rx='6' fill='%23542C3A' opacity='0.75'/%3E%3Crect x='52' y='34' width='16' height='10' rx='3' fill='%23C78391'/%3E%3C/svg%3E";
