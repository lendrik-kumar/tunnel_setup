import express from 'express';

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello,sv World!');
})

app.get('/api/data', (req, res) => {
    const data = {
        message: 'This is some data from the server',
        timestamp: new Date()
    };
    res.json(data);
})

app.listen(3443, () => {
    console.log('Server is running on port 3443');
})