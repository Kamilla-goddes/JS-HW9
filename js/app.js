function logItems(array) {
  for (let i = 0; i < array.length; i++) {
    console.log(i + 1 + " - " + array[i]);
  }
}

function calculateEngravingPrice(message, pricePerWord) {
  const words = message.split(" ");
  return words.length * pricePerWord;
}

function findLongestWord(string) {
  const words = string.split(" ");
  let longestWord = "";

  for (let i = 0; i < words.length; i++) {
    if (words[i].length > longestWord.length) {
      longestWord = words[i];
    }
  }
  return longestWord;
}

function formatString(string) {
  if (string.length <= 40) {
    return string;
  }
  return string.slice(0, 40) + "...";
}

function checkForSpam(message) {
  return text.includes("spam") || text.includes("sale");
}

let input;
const numbers = [];
let total = 0;

while (true) {
  input = prompt("Введіть число");

  if (input === null) {
    break;
  }

  numbers.push(Number(input));
}

for (let i = 0; i < numbers.length; i++) {
  total += numbers[i];
}

if (numbers.length > 0) {
  console.log("Загальна сума чисел дорівнює " + total);
}
