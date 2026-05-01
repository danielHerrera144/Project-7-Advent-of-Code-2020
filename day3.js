const fs = require('fs');

const grid = fs.readFileSync('day3.txt', 'utf8')
    .trim()
    .split('\n')
    .map(line => line.trimEnd());

const width = grid[0].length;

const slopes = [
    { right: 1, down: 1 },
    { right: 3, down: 1 },
    { right: 5, down: 1 },
    { right: 7, down: 1 },
    { right: 1, down: 2 },
];

const countTrees = (right, down) => {
    let trees = 0;
    let col = 0;
    for (let row = 0; row < grid.length; row += down) {
        if (grid[row][col % width] === '#') trees++;
        col += right;
    }
    return trees;
};

let result = 1;
for (const { right, down } of slopes) {
    const trees = countTrees(right, down);
    console.log(`Right ${right}, Down ${down}: ${trees} trees`);
    result *= trees;
}

console.log('\nAnswer (product):', result);