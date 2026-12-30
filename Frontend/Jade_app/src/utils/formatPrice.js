/**
 * Format a number as Indian Rupees
 * @param {number} amount
 * @param {boolean} [showFree=true] - Return "Free" if amount is 0
 */
export const formatPrice = (amount, showFree = true) => {
  if (showFree && (!amount || amount === 0)) return 'Free';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
};

/**
 * Format price with discount
 * @param {number} price
 * @param {number} discount - Discount percentage (0–100)
 */
export const formatDiscountedPrice = (price, discount = 0) => {
  const discounted = price - (price * discount) / 100;
  return {
    original: formatPrice(price),
    discounted: formatPrice(discounted),
    saved: formatPrice(price - discounted),
    percentage: discount,
  };
};
