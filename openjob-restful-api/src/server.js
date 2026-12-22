import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import routes from './routes/index.js';
import errorHandler from './middlewares/errorHandler.js';

dotenv.config();

const app = express();
const host = process.env.HOST || 'localhost';
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use(routes);

app.use((req, res) => {
    res.status(404).json({
        status: 'failed',
        message: 'Route tidak ditemukan',
    });
});

app.use(errorHandler);

app.listen(port, host, () => {
    console.log(`Server berjalan pada http://${host}:${port}`);
});