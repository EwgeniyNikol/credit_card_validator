export default class CardSystemChecker {
  static check(number) {
    const cleaned = number.replace(/\s/g, '');

    const rules = [
      { name: 'mir', pattern: /^220[0-4]/ },
      { name: 'visa', pattern: /^4/ },
      { name: 'mastercard', pattern: /^5[1-5]/ },
      { name: 'amex', pattern: /^3[47]/ },
      { name: 'discover', pattern: /^6011/ },
      { name: 'jcb', pattern: /^35(2[89]|[3-8])/ },
      { name: 'diners', pattern: /^30[0-5]/ },
    ];

    const match = rules.find((rule) => rule.pattern.test(cleaned));
    return match ? match.name : null;
  }
}
