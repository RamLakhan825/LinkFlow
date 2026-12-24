import 'dotenv/config';
import express from 'express';
import cookieParser from 'cookie-parser';
import { connectDB } from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import { errorHandler } from './middlewares/errorHandler.js';
import linkRoutes from './routes/linkRoutes.js';
import { redirect } from './controllers/linkController.js';
import { fileURLToPath } from 'node:url';

const app = express();
app.set('trust proxy', 1); // needed behind Render's proxy
app.use(express.json());
app.use(cookieParser());

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/auth', authRoutes);
app.use('/api/links', linkRoutes);
app.get('/r/:code', redirect);
const dist = fileURLToPath(new URL('../frontend/dist', import.meta.url));

app.use('/api', (req, res) => res.status(404).json({ message: 'Not found' }));
app.use(express.static(dist));
app.get('/{*splat}', (req, res) => res.sendFile('index.html', { root: dist }));
app.use(errorHandler);

await connectDB();
app.listen(process.env.PORT || 5000, () => console.log('Server running'));