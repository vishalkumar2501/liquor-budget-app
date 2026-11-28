/**
 * Secure masking utility for financial identifiers (UPI ID & Bank Account)
 * Never stores full account numbers, debit cards, or PINs.
 */

/**
 * Masks a UPI ID or Bank Account Number
 * Supports both (type, identifier) and (identifier, type) argument order
 */
const maskAccountIdentifier = (arg1, arg2) => {
  let type = 'NONE';
  let identifier = '';

  if (typeof arg1 === 'string' && ['UPI', 'BANK', 'NONE'].includes(arg1.toUpperCase())) {
    type = arg1.toUpperCase();
    identifier = arg2;
  } else if (typeof arg2 === 'string' && ['UPI', 'BANK', 'NONE'].includes(arg2.toUpperCase())) {
    identifier = arg1;
    type = arg2.toUpperCase();
  } else {
    identifier = arg1 || arg2 || '';
    if (identifier.includes('@')) {
      type = 'UPI';
    } else {
      type = 'BANK';
    }
  }

  if (!identifier || typeof identifier !== 'string') {
    return '';
  }

  const trimmed = identifier.trim();

  if (type === 'UPI') {
    // Format: username@provider -> us***@provider
    const parts = trimmed.split('@');
    if (parts.length === 2) {
      const username = parts[0];
      const provider = parts[1];
      if (username.length <= 2) {
        return `${username[0]}***@${provider}`;
      } else {
        const visibleStart = username.slice(0, 2);
        return `${visibleStart}***@${provider}`;
      }
    }
    return trimmed.length > 4 
      ? `${trimmed.slice(0, 2)}***${trimmed.slice(-2)}` 
      : '***';
  }

  if (type === 'BANK') {
    // Format: show only last 4 digits, mask previous digits with X
    // e.g. 123456789012 -> XXXXXXXX9012
    const cleanDigits = trimmed.replace(/\D/g, '');
    if (cleanDigits.length <= 4) {
      return 'XXXX' + cleanDigits;
    }
    const last4 = cleanDigits.slice(-4);
    const maskedLength = cleanDigits.length - 4;
    return 'X'.repeat(Math.max(maskedLength, 4)) + last4;
  }

  return trimmed;
};

module.exports = {
  maskAccountIdentifier
};
