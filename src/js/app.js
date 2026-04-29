import CardValidator from './validator';
import CardSystemChecker from './checkSystem';
import mirImg from '../img/mir.png';
import visaImg from '../img/visa.png';
import mastercardImg from '../img/mastercard.png';
import amexImg from '../img/amex.png';
import discoverImg from '../img/discover.png';
import jcbImg from '../img/jcb.png';
import dinersImg from '../img/diners-club.png';

export default class App {
  constructor() {
    this.input = document.getElementById('card-input');
    this.button = document.getElementById('validate-btn');
    this.result = document.getElementById('result');
    this.container = document.querySelector('.card-images');
    this.images = {
      mir: mirImg,
      visa: visaImg,
      mastercard: mastercardImg,
      amex: amexImg,
      discover: discoverImg,
      jcb: jcbImg,
      diners: dinersImg,
    };
    this.cardImgs = [];
  }

  init() {
    this.renderCards();
    this.input.addEventListener('input', (e) => {
      e.target.value = e.target.value.replace(/[^0-9\s]/g, '');
      this.highlightCard();
    });
    this.button.addEventListener('click', () => this.validate());
    const clearBtn = document.getElementById('clear-btn');
    clearBtn.addEventListener('click', () => {
      this.input.value = '';
      this.result.textContent = '';
      this.cardImgs.forEach((img) => img.classList.remove('active'));
      this.input.maxLength = 19;
    });
  }

  renderCards() {
    Object.keys(this.images).forEach((system) => {
      const img = document.createElement('img');
      img.className = 'card-img';
      img.src = this.images[system];
      img.alt = system;
      img.dataset.system = system;
      this.container.append(img);
      this.cardImgs.push(img);
    });
  }

  highlightCard() {
    const system = CardSystemChecker.check(this.input.value);
    this.cardImgs.forEach((img) => {
      img.classList.toggle('active', img.dataset.system === system);
    });

    const limits = {
      amex: 15,
      diners: 14,
      mir: 16,
      visa: 16,
      mastercard: 16,
      discover: 16,
      jcb: 16,
    };
    this.input.maxLength = limits[system] || 19;
  }

  validate() {
    const number = this.input.value;
    if (CardValidator.isValid(number)) {
      this.result.textContent = 'Карта валидна';
      this.result.style.color = 'green';
    } else {
      this.result.textContent = 'Карта невалидна';
      this.result.style.color = 'red';
    }
  }
}
