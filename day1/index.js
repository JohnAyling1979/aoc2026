const fs = require('fs');

const sample = fs.readFileSync('sample', 'utf8').split('\n').map(Number);
const data = fs.readFileSync('data', 'utf-8').split('\n').map(Number);

const part1 = (data) => {
    const map = new Map();

    data.forEach(item => {
        if (map.has(item)) {
            map.set(item, map.get(item) + 1)
        } else {
            map.set(item, 1)
        }
    });

    const sorted = [...map.entries()].sort((x, y) => y[1] - x[1]);
    
    return sorted[0][0] * sorted[1][0] * sorted[2][0]
}

const part2 = (data) => {
    const map = new Map();

    data.forEach(item => {
        if (map.has(item)) {
            map.set(item, map.get(item) + 1)
        } else {
            map.set(item, 1)
        }
    });

    const sorted = [...map.entries()].sort((x, y) => y[1] - x[1]);

    return sorted[map.size - 1][0] * sorted[map.size - 2][0] * sorted[map.size - 3][0]
}

// Test 1
console.log(part1(sample) === 186276);

// Part 1
console.log(part1(data));

// Test 2
console.log(part2(sample) === 193050);

// Part 2
console.log(part2(data));
