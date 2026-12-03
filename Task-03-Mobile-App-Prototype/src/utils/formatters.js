export const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);

export const formatEventDate = (isoDate) => {
  const date = new Date(`${isoDate}T00:00:00`);
  return {
    monthShort: date.toLocaleDateString('en-US', { month: 'short' }).toUpperCase(),
    dayNum: date.toLocaleDateString('en-US', { day: '2-digit' }),
    weekdayShort: date.toLocaleDateString('en-US', { weekday: 'short' }),
    fullDate: date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }),
  };
};

export const generateBookingRef = () => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 6; i += 1) {
    suffix += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `EVT-26-${suffix}`;
};
