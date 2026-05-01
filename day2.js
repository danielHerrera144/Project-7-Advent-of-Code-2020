const fs = require('fs');

// Read and parse input
const lines = fs.readFileSync('day2.txt', 'utf-8')
  .split('\n')
  .filter(line => line.trim() !== '');

function parseLine(line) {
  // More robust parsing: split by space or colon
  const parts = line.split(' ');
  const range = parts[0].split('-');
  const min = parseInt(range[0], 10);
  const max = parseInt(range[1], 10);
  const letter = parts[1].replace(':', ''); // Remove the colon
  const password = parts[2];
  
  return { min, max, letter, password };
}

// Part 1: Count valid passwords (frequency between min and max)
function isValidPart1({ min, max, letter, password }) {
  const count = (password.match(new RegExp(letter, 'g')) || []).length;
  return count >= min && count <= max;
}

// Part 2: Count valid passwords (exactly one of the two positions matches)
function isValidPart2({ min, max, letter, password }) {
  const pos1 = password[min - 1] === letter;
  const pos2 = password[max - 1] === letter;
  return pos1 !== pos2; // exactly one is true
}

// Process data
const entries = lines.map(parseLine);

const validPart1 = entries.filter(isValidPart1).length;
const validPart2 = entries.filter(isValidPart2).length;

console.log(`Part 1 - Valid passwords: ${validPart1}`);
console.log(`Part 2 - Valid passwords: ${validPart2}`);