/**
 * @jest-environment jsdom
 */

import App from '../src/js/app';

document.body.innerHTML = `
  <div class="widget">
    <div class="card-images"></div>
    <div class="input-wrapper">
      <input type="text" id="card-input">
      <button id="clear-btn" class="clear-btn">&times;</button>
    </div>
    <button id="validate-btn">Проверить</button>
    <p id="result"></p>
  </div>
`;

const app = new App();
app.init();

describe('Card Widget DOM interaction', () => {
  const testCases = [
    { number: '4532015112830366', expected: 'Карта валидна', color: 'green' },
    { number: '1234567890123456', expected: 'Карта невалидна', color: 'red' },
    { number: '22001234567890ab', expected: 'Карта невалидна', color: 'red' },
    { number: '1111111111111111', expected: 'Карта невалидна', color: 'red' },
  ];

  test.each(testCases)(
    'input "$number" shows "$expected"',
    ({ number, expected, color }) => {
      const input = document.getElementById('card-input');
      const button = document.getElementById('validate-btn');
      const result = document.getElementById('result');

      input.value = number;
      button.click();

      expect(result.textContent).toBe(expected);
      expect(result.style.color).toBe(color);
    },
  );
});
