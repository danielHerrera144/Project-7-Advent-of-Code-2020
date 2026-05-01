const fs = require('fs');

const input = fs.readFileSync('day7.txt', 'utf-8');
const rules = input.split('\n').filter(line => line.trim() !== '');

// Parse rules into a graph
const contains = {}; // bag -> { innerBag: count }
const containedBy = {}; // innerBag -> [outerBag]

for (const rule of rules) {
  const [outer, innerPart] = rule.split(' bags contain ');
  
  if (innerPart === 'no other bags.') {
    contains[outer] = {};
    continue;
  }
  
  const innerBags = innerPart.split(', ');
  contains[outer] = {};
  
  for (const inner of innerBags) {
    const match = inner.match(/(\d+) (.*?) bag/);
    if (match) {
      const count = parseInt(match[1], 10);
      const color = match[2];
      contains[outer][color] = count;
      
      // Build reverse mapping for Part 1
      if (!containedBy[color]) containedBy[color] = [];
      containedBy[color].push(outer);
    }
  }
}

// Part 1: Find all bags that can eventually contain a shiny gold bag
function findOuterBags(target) {
  const visited = new Set();
  const queue = [target];
  
  while (queue.length > 0) {
    const current = queue.shift();
    const parents = containedBy[current] || [];
    
    for (const parent of parents) {
      if (!visited.has(parent)) {
        visited.add(parent);
        queue.push(parent);
      }
    }
  }
  
  return visited.size;
}

// Part 2: Count total bags inside a shiny gold bag
function countInnerBags(color) {
  let total = 0;
  const inner = contains[color];
  
  for (const [innerColor, count] of Object.entries(inner)) {
    total += count + count * countInnerBags(innerColor);
  }
  
  return total;
}

const part1 = findOuterBags('shiny gold');
const part2 = countInnerBags('shiny gold');

console.log(`Part 1 - Bags that can contain shiny gold: ${part1}`);
console.log(`Part 2 - Bags inside shiny gold: ${part2}`);