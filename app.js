const express = require('express');
const morgan = require('morgan');

const app = express();
app.use(morgan('dev'));
// morgan('dev') will log the details of incoming requests to the console in a concise format, which is useful for development and debugging purposes.
// koisa bhi route server pe hit hua vo pta chalega aur usne response me kitna time diya ye bhi pta chalega
app.get('/', (req, res) => {
    for (let i = 0; i < 9999999; i++) {

    }
    res.send('Hello World!');
});
app.get('/test', (req, res) => {
   
})
app.listen(3000, () => {
    console.log('Example app listening on port 3000!');
})