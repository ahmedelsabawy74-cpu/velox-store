export function validateEmail(email) {
  const trimmed = String(email || '').trim();
  if (!trimmed) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

export function validateEgyptianPhone(phone) {
  const digits = String(phone || '').replace(/[\s\-()]/g, '');
  return /^(\+?20)?0?1[0125][0-9]{8}$/.test(digits) || digits.length >= 10;
}

export function validateCheckoutForm(info) {
  const errors = {};

  if (!info.fullName || info.fullName.trim().length < 3) {
    errors.fullName = 'Please enter your full name (at least 3 characters).';
  }

  if (!info.phone || !validateEgyptianPhone(info.phone)) {
    errors.phone = 'Please enter a valid mobile number for delivery confirmation.';
  }

  if (info.email && info.email.trim().length > 0 && !validateEmail(info.email)) {
    errors.email = 'Please enter a valid email address or leave this field blank.';
  }

  if (!info.city || info.city.trim().length < 2) {
    errors.city = 'Please enter your city or governorate.';
  }

  if (!info.address || info.address.trim().length < 8) {
    errors.address = 'Please enter your complete street address and building details.';
  }

  return errors;
}
