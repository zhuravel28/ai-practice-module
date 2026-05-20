const calculateDiscount = require("../src/discount");

describe("calculateDiscount", () => {
  test("повертає знижку 20% для vip клієнта", () => {
    expect(calculateDiscount(100, "vip")).toBe(80);
  });

  test("повертає знижку 5% для regular клієнта", () => {
    expect(calculateDiscount(100, "regular")).toBe(95);
  });

  test("повертає початкову ціну для невідомого типу клієнта", () => {
    expect(calculateDiscount(100, "new")).toBe(100);
  });

  test("повертає початкову ціну, якщо тип клієнта не передано", () => {
    expect(calculateDiscount(100)).toBe(100);
  });

  test("правильно обробляє граничний випадок price = 0", () => {
    expect(calculateDiscount(0, "vip")).toBe(0);
  });

  test("викидає помилку при від’ємній ціні", () => {
    expect(() => calculateDiscount(-10, "vip")).toThrow("Invalid price");
  });
});