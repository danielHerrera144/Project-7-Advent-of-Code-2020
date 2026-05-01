const fs = require('fs');

// Read and parse input
const boardingPasses = fs.readFileSync('day5.txt', 'utf-8')
  .split('\n')
  .filter(line => line.trim() !== '');

// Convert a boarding pass to seat ID
function getSeatId(pass) {
  // Replace F/B with binary: F=0, B=1 for rows
  // Replace L/R with binary: L=0, R=1 for columns
  const binary = pass
    .replace(/F/g, '0')
    .replace(/B/g, '1')
    .replace(/L/g, '0')
    .replace(/R/g, '1');
  
  // Parse as binary number
  const seatId = parseInt(binary, 2);
  return seatId;
}

// Calculate all seat IDs
const seatIds = boardingPasses.map(getSeatId);

// Part 1: Highest seat ID
const highestSeatId = Math.max(...seatIds);
console.log(`Part 1 - Highest seat ID: ${highestSeatId}`);

// Part 2: Find your seat (missing seat ID)
seatIds.sort((a, b) => a - b);
let mySeat = null;
for (let i = 0; i < seatIds.length - 1; i++) {
  if (seatIds[i + 1] !== seatIds[i] + 1) {
    mySeat = seatIds[i] + 1;
    break;
  }
}
console.log(`Part 2 - My seat ID: ${mySeat}`);