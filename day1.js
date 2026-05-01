const fs = require('fs');

// Read the numbers from the file
const numbers = fs.readFileSync('day1.txt', 'utf-8')
  .split('\n')
  .map(Number)
  .filter(n => !isNaN(n));

// Part 1: Find two numbers that sum to 2020
function findTwoSum(numbers, target) {
  const seen = new Set();
  
  for (const num of numbers) {
    const complement = target - num;
    if (seen.has(complement)) {
      return { num1: complement, num2: num, product: complement * num };
    }
    seen.add(num);
  }
  return null;
}

const result = findTwoSum(numbers, 2020);

//multiply both numbers
if (result) {
  console.log(`Found: ${result.num1} + ${result.num2} = 2020`);
  console.log(`Product: ${result.product}`);
} else {
  console.log('No two numbers sum to 2020');
}

//Part 2: Find three numbers that sum to 2020
function findThreeSum(numbers, target) {
  const sorted = [...numbers].sort((a, b) => a - b);
  
  for (let i = 0; i < sorted.length - 2; i++) {
    let left = i + 1;
    let right = sorted.length - 1;
    
    while (left < right) {
      const sum = sorted[i] + sorted[left] + sorted[right];
      if (sum === target) {
        return {
          num1: sorted[i],
          num2: sorted[left],
          num3: sorted[right],
          product: sorted[i] * sorted[left] * sorted[right]
        };
      } else if (sum < target) {
        left++;
      } else {
        right--;
      }
    }
  }
  return null;
}

const result3 = findThreeSum(numbers, 2020);
if (result3) {
  console.log(`\nPart 2 - Three numbers: ${result3.num1} + ${result3.num2} + ${result3.num3} = 2020`);
  console.log(`Product: ${result3.product}`);
}