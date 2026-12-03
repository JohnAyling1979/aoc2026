const fs = require('fs');

const waypoints = {
    'r': 1,
    'o': 2,
    'y': 3,
    'g': 4,
    'b': 5,
    'v': 6,
};

const sample1 = fs.readFileSync('sample1', 'utf8').split('');
const sample2 = fs.readFileSync('sample2', 'utf8').split('');
const sample3 = fs.readFileSync('sample3', 'utf8').split('');
const sample4 = fs.readFileSync('sample4', 'utf8').split('');
const sample5 = fs.readFileSync('sample5', 'utf8').split('');
const sample6 = fs.readFileSync('sample6', 'utf8').split('');

const data = fs.readFileSync('data', 'utf-8').split('');

const part1 = (data) => {
    let distance = 0;
    let location = 'r'

    data.forEach(next => {
        if (waypoints[next] > waypoints[location]) {
            distance += waypoints[next] - waypoints[location];
        } else {
            distance += waypoints[next] + 6 - waypoints[location];
        }

        location = next
    });

    return distance;
}

const part2 = (data) => {
    let distance = 0;
    let location = 'r'

    while(data.length !== 0) {
        let max = 0;
        let maxIndex = 0;
        let waypoint = null;

        for (let i = 0; i < data.length; i++) {
            let currentDistance = 0;
            next = data[i];

            if (waypoints[next] > waypoints[location]) {
                currentDistance = waypoints[next] - waypoints[location];
            } else {
                currentDistance = waypoints[next] + 6 - waypoints[location];
            }

            if (currentDistance > max) {
                max = currentDistance;
                maxIndex = i;
                waypoint = data[i];
            }
        }

        distance += max
        location = waypoint;
        data.splice(maxIndex, 1);
    };

    return distance;
}

// Test 1
console.log(part1(sample1) === 11);
console.log(part1(sample2) === 30);
console.log(part1(sample3) === 35);

// // Part 1
console.log(part1(data));

// // Test 2
console.log(part2(sample4) === 33);
console.log(part2(sample5) === 55);
console.log(part2(sample6) === 103);

// // Part 2
console.log(part2(data));
