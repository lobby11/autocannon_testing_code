const autocannon = require("autocannon");

const url = 'http://localhost:3000';
const duration = 30; // duration in seconds

const instance = autocannon({
    url,
    duration
}, (err, result) => {

    if (err) {
        console.error('Error:', err);

    } else {
        console.log('Number of requests:', result.requests.total);
        console.log('Duration (seconds):', result.duration);
// console.log('Result:', result);
    }

});

autocannon.track(instance);


