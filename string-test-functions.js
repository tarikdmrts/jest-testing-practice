function capitalize(str) {
  let newStr = str[0].toUpperCase() + str.slice(1);
  return newStr;
}
function reverse(str) {
  let newStr = [];

  for (let i = str.length - 1; i >= 0; i--) {
    newStr.push(str[i]);
  }

  return newStr.join("");
}

class Calculator {
  static add(number1, number2) {
    return number1 + number2;
  }
  static subtract = (number1, number2) => number1 - number2;
  static divide = (number1, number2) => number1 / number2;
  static multiply = (number1, number2) => number1 * number2;
}

function caesarCipher(str, shiftNumber) {
  let cipheredStr = str
    .split("")
    .map((char) => {
      let regex = new RegExp(/^(?=.*[a-zA-Z])/);
      if (char.match(regex)) {
        const code = char.charCodeAt(0);
        const base = code >= 65 && code <= 90 ? 65 : 97;
        let shiftedCode =
          ((((code - base + shiftNumber) % 26) + 26) % 26) + base;
        let shiftedChar = String.fromCharCode(shiftedCode);
        return shiftedChar;
      } else {
        return char;
      }
    })
    .join("");

  return cipheredStr;
}

function analyzeArray(numbers) {
  const average =
    numbers.reduce((total, number) => {
      return total + number;
    }, 0) / numbers.length;

  const min = numbers.reduce((prev, current) => {
    if (current > prev) {
      return prev;
    } else {
      return current;
    }
  });

  const max = numbers.reduce((prev, current) => {
    if (current > prev) {
      return current;
    } else {
      return prev;
    }
  });

  return {
    average: average,
    min: min,
    max: max,
    length: numbers.length,
  };
}
export { Calculator, caesarCipher, capitalize, reverse, analyzeArray };
