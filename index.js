//reverse a string
function reverseString(str) {
  return str.split("").reverse().join("");
}

//count characters
function countCharacters(str) {
  return str.length;
}

//capitalize words
function capitalizeWords(sentence) {
  return sentence
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

//Array functions
//find max and min
function findMax(arr) {
  return Math.max(...arr);
}

function findMin(arr) {
  return Math.min(...arr);
}

//sum of array
function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}

//filter array
function filterArray(arr, condition) {
  return arr.filter(condition);
}

// Example usage:
const result = filterArray([1, 6, 3, 8], (num) => num > 5);

//Mathematical function
//factorial
function factorial(n) {
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
}

//Prime number check
function isPrime(num) {
  if (num <= 1) return false;

  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }

  return true;
}

//Fibonacci sequence
function fibonacci(n) {
  let sequence = [];

  if (n >= 1) sequence.push(0);
  if (n >= 2) sequence.push(1);

  for (let i = 2; i < n; i++) {
    sequence.push(sequence[i - 1] + sequence[i - 2]);
  }

  return sequence;
}

console.log(reverseString("hello"));
console.log(countCharacters("hello"));
console.log(capitalizeWords("hello world"));

console.log(findMax([1, 5, 3]));
console.log(findMin([1, 5, 3]));
console.log(sumArray([1, 2, 3]));

console.log(isPrime(7));
console.log(factorial(5));
console.log(fibonacci(5));
