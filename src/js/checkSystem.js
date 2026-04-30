export default class CardSystemChecker {
  static check(number) {
    const cleaned = number.replace(/\s/g, '');

    const rules = [
      { name: 'mir', pattern: /^220[0-4]/ },
      { name: 'visa', pattern: /^4/ },
      { name: 'mastercard', pattern: /^(5[1-5]|2(?:2[2-9]|[3-6]\d|27[01]\d)|2720)/ },
      { name: 'amex', pattern: /^3[47]/ },
      { name: 'discover', pattern: /^(6011|65|64[4-9]|622(?:1[2-9]|[2-8]\d|9[01]))/ },
      { name: 'jcb', pattern: /^35(2[89]|[3-8])/ },
      { name: 'diners', pattern: /^(30[0-5]|36|38|39)/ },
    ];

    const match = rules.find((rule) => rule.pattern.test(cleaned));
    return match ? match.name : null;
  }
}
