import {
  Calculator,
  capitalize,
  reverse,
  caesarCipher,
  analyzeArray,
} from "./string-test-functions";

test("Capitalize test", () => {
  expect(capitalize("abc")).toBe("Abc");
});

test("Reverse test", () => {
  expect(reverse("ABC")).toBe("CBA");
});

test("Calculator tests", () => {
  expect(Calculator.add(1, 2)).toBe(3);
  expect(Calculator.subtract(3, 1)).toBe(2);
  expect(Calculator.multiply(2, 3)).toBe(6);
  expect(Calculator.divide(6, 2)).toBe(3);
});

test("Caesar Cipher test", () => {
  expect(caesarCipher("xyz", 3)).toBe("abc");
  expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
});

test("Analyze Array test", () => {
  expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({
    average: 4,
    min: 1,
    max: 8,
    length: 6,
  });
});
