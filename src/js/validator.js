export default class CardValidator {
  static isValid(number) {
    const cleaned = number.replace(/\s/g, '');
    if (!/^\d+$/.test(cleaned)) return false;

    let sum = 0;
    const parity = cleaned.length % 2;

    for (let i = 0; i < cleaned.length; i += 1) {
      let digit = parseInt(cleaned[i], 10);
      if (i % 2 === parity) {
        digit *= 2;
        if (digit > 9) digit -= 9;
      }
      sum += digit;
    }

    return sum % 10 === 0;
  }
}
