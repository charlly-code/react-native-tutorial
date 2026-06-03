
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;
const userRouter = require('./router/userRouter');
const articleRouter = require('./router/articleRouter');

const corsOptions = {
    origin: 'http://localhost:8082', // Allow requests from this origin
    methods: ['GET', 'POST', 'PUT', 'DELETE'], // Allowed HTTP methods
    allowedHeaders: ['Content-Type', 'application/json'], // Allowed headers
};
app.use(cors(corsOptions));


app.use('/images/blog', express.static('images/blog'));

app.use(express.json());
app.use('/api/blog', articleRouter);
app.use('/api/users', userRouter);


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});