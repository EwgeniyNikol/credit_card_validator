import CardValidator from '../src/js/validator.js';

test('valid Visa card', () => {
  expect(CardValidator.isValid('4532015112830366')).toBe(true);
});

test('invalid card number', () => {
  expect(CardValidator.isValid('1234567890123456')).toBe(false);
});

test('card with spaces', () => {
  expect(CardValidator.isValid('4532 0151 1283 0366')).toBe(true);
});

test('non-numeric characters', () => {
  expect(CardValidator.isValid('4532abcd12830366')).toBe(false);
});
