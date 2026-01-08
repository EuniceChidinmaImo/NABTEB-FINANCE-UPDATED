
/**
 * Parse a string that may contain currency symbols and commas into a numeric value
 * @param {string} value - The string value to parse
 * @returns {number} The parsed numeric value
 */
export const parseNumericValue = (value) => {
  if (!value) return 0;
  
  // If it's already a number, return it
  if (typeof value === 'number') return value;
  
  // Convert to string if not already
  const stringValue = String(value);
  
  // Remove currency symbols, commas, and other non-numeric characters
  // but preserve the decimal point and minus sign
  return parseFloat(
    stringValue.replace(/[^0-9.-]/g, '')
  ) || 0;
};

/**
 * Format a number as NGN currency
 * @param {number|string} value - The value to format
 * @param {boolean} showSymbol - Whether to show the ₦ symbol
 * @returns {string} The formatted currency string
 */
export const formatCurrency = (value, showSymbol = true) => {
  // Parse the value if it's a string
  const numericValue = parseNumericValue(value);
  
  // Format with Intl.NumberFormat
  const formatter = new Intl.NumberFormat('en-NG', {
    style: showSymbol ? 'currency' : 'decimal',
    currency: 'NGN',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
  
  return formatter.format(numericValue);
};

/**
 * Format a number as currency with a custom color based on whether it's positive or negative
 * @param {number|string} value - The value to format
 * @returns {Object} An object with the formatted value and a color
 */
export const formatCurrencyWithColor = (value) => {
  const numericValue = parseNumericValue(value);
  const formattedValue = formatCurrency(numericValue);
  
  let color = "gray.700"; // Default color
  
  if (numericValue < 0) {
    color = "red.500"; // Negative values in red
  } else if (numericValue > 0) {
    color = "green.600"; // Positive values in green
  }
  
  return { value: formattedValue, color };
};
