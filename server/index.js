import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import authRoutes from './routes/auth.js';
import listingRoutes from './routes/listings.js';
import messageRoutes from './routes/messages.js';
import uploadRoutes from './routes/uploads.js';
import searchRoutes from './routes/searches.js';
import { configureCloudinary, isCloudinaryConfigured } from './config/cloudinary.js';

dotenv.config();
configureCloudinary();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true,
  })
);
app.use(morgan('dev'));
app.use(express.json({ limit: '2mb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, app: 'My Second Home', version: '1.0.0' });
});

app.use('/api/auth', authRoutes);
app.use('/api/listings', listingRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/uploads', uploadRoutes);
app.use('/api/searches', searchRoutes);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: err.message || 'Server error' });
});

async function start() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('Set MONGODB_URI in server/.env (Atlas or local MongoDB connection string)');
  }
  await mongoose.connect(uri);
  console.log('MongoDB connected');
  console.log(
    isCloudinaryConfigured()
      ? 'Cloudinary configured — image uploads enabled'
      : 'Cloudinary not configured — set CLOUDINARY_* in .env to enable uploads'
  );
  app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
}

start().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
