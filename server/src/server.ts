import './config/env.js';
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { env } from './config/env.js';
import router from './routes/index.js';
import { errorHandler } from './middleware/errorHandler.js';
import { notFound } from './middleware/notFound.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));
app.use((req, _res, next) => {
    if (req.body && Object.keys(req.body).length > 0) {
        console.log('Request body:', JSON.stringify(req.body, null, 2));
    }
    next();
});

app.use('/api', router);

app.use(notFound);
app.use(errorHandler);

app.listen(env.port, () => {
    console.log(`Agent API v 2.0 running on http://localhost:${env.port}`);
});

export default app;
