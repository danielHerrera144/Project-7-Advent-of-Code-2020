const fs = require('fs');

// Read and parse input - split on double newlines
const input = fs.readFileSync('day6.txt', 'utf-8');
const groups = input.split(/\r?\n\r?\n/).filter(g => g.trim() !== '');

// Part 1: Count unique 'yes' answers per group
let totalPart1 = 0;
for (const group of groups) {
  // Remove newlines and get unique characters
  const uniqueAnswers = new Set(group.replace(/\s/g, '').split(''));
  totalPart1 += uniqueAnswers.size;
}

// Part 2: Count answers where everyone in the group said 'yes'
let totalPart2 = 0;
for (const group of groups) {
  const persons = group.split(/\r?\n/).filter(p => p.trim() !== '');
  
  if (persons.length === 0) continue;
  
  // Start with the first person's answers
  let commonAnswers = new Set(persons[0].split(''));
  
  // Intersect with each subsequent person's answers
  for (let i = 1; i < persons.length; i++) {
    const personAnswers = new Set(persons[i].split(''));
    commonAnswers = new Set(
      [...commonAnswers].filter(answer => personAnswers.has(answer))
    );
  }
  
  totalPart2 += commonAnswers.size;
}

console.log(`Part 1 - Sum of unique answers: ${totalPart1}`);
console.log(`Part 2 - Sum of common answers: ${totalPart2}`);