import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import routes from './routes/index.js';
import { errorHandler } from './middlewares/errorHandler.js';
import { appConfig } from './config/appConfig.js';

const app = express();

app.use(helmet());
app.use(cors({ origin: appConfig.corsOrigin, methods: ['GET', 'POST', 'PUT', 'DELETE'], allowedHeaders: ['Content-Type', 'Authorization'] }));
app.use(morgan(appConfig.logFormat));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get('/api/health', (req, res) => res.status(200).json({ success: true, data: { status: 'OK' }, message: 'API SALUS en ligne' }));
app.use('/api', routes);
app.use(errorHandler);

export default app;
