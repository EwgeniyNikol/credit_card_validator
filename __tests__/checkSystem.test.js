import CardSystemChecker from '../src/js/checkSystem.js';

test('Visa detection', () => {
  expect(CardSystemChecker.check('4532015112830366')).toBe('visa');
});

test('MasterCard detection', () => {
  expect(CardSystemChecker.check('5555555555554444')).toBe('mastercard');
});

test('MIR detection', () => {
  expect(CardSystemChecker.check('2200123456789010')).toBe('mir');
});

test('Amex detection', () => {
  expect(CardSystemChecker.check('378282246310005')).toBe('amex');
});
