/**
 * Card helpers for the checkout form: input formatting and the checks the
 * checkout schema uses. Pure functions, so they are easy to unit test.
 */

export const CARD_NUMBER_MIN_DIGITS = 13;
export const CARD_NUMBER_MAX_DIGITS = 19;

/** Removes everything that is not a digit: "1234 5678" → "12345678". */
export function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

/** Groups the digits by four, as printed on a card: "4242424242424242" → "4242 4242 4242 4242". */
export function formatCardNumber(value: string): string {
  const digits = digitsOnly(value).slice(0, CARD_NUMBER_MAX_DIGITS);
  return digits.replace(/(\d{4})(?=\d)/g, "$1 ");
}

/** Formats the expiry as MM/YY while typing: "1228" → "12/28", "1" → "1". */
export function formatExpiry(value: string): string {
  const digits = digitsOnly(value).slice(0, 4);
  return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
}

/**
 * Luhn checksum, the check digit used by all major card networks.
 * It catches most typos (one wrong digit, two swapped neighbours).
 */
export function isLuhnValid(digits: string): boolean {
  if (!/^\d+$/.test(digits)) return false;

  let sum = 0;
  // Walk from the right; every second digit is doubled.
  for (let i = 0; i < digits.length; i++) {
    let digit = Number(digits[digits.length - 1 - i]);
    if (i % 2 === 1) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
  }
  return sum % 10 === 0;
}

/** Returns an error message for the card number, or null when it is valid. */
export function getCardNumberError(value: string): string | null {
  const digits = digitsOnly(value);
  if (digits.length === 0) return "Card number is required";
  if (digits.length < CARD_NUMBER_MIN_DIGITS || digits.length > CARD_NUMBER_MAX_DIGITS) {
    return `Card number must have ${CARD_NUMBER_MIN_DIGITS}–${CARD_NUMBER_MAX_DIGITS} digits`;
  }
  if (!isLuhnValid(digits)) return "Card number is not valid";
  return null;
}

/**
 * Returns an error message for an MM/YY expiry, or null when it is valid.
 * A card stays valid until the end of its expiry month.
 * @param now injectable for tests; defaults to the current date.
 */
export function getExpiryError(value: string, now: Date = new Date()): string | null {
  if (value.trim() === "") return "Expiry date is required";

  const match = /^(\d{2})\/(\d{2})$/.exec(value.trim());
  if (!match) return "Use the MM/YY format";

  const month = Number(match[1]);
  const year = 2000 + Number(match[2]);
  if (month < 1 || month > 12) return "Month must be between 01 and 12";

  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1;
  if (year < currentYear || (year === currentYear && month < currentMonth)) {
    return "Card has expired";
  }
  return null;
}
