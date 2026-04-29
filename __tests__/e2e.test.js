const puppeteer = require('puppeteer-core');

const BASE_URL = 'http://localhost:8080';

function getChromePath() {
  if (process.platform === 'win32') {
    return 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  }
  return undefined;
}

let browser;
let page;

beforeAll(async () => {
  browser = await puppeteer.launch({
    executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || getChromePath(),
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
    headless: true,
  });
  page = await browser.newPage();
  await page.goto(BASE_URL);
}, 15000);

afterAll(async () => {
  if (browser) await browser.close();
});

test('valid card shows success', async () => {
  await page.type('#card-input', '4532015112830366');
  await page.click('#validate-btn');
  const result = await page.$eval('#result', (el) => el.textContent);
  expect(result).toBe('Карта валидна');
}, 15000);

test('invalid card shows error', async () => {
  await page.click('#card-input', { clickCount: 3 });
  await page.type('#card-input', '1234567890123456');
  await page.click('#validate-btn');
  const result = await page.$eval('#result', (el) => el.textContent);
  expect(result).toBe('Карта невалидна');
}, 15000);
