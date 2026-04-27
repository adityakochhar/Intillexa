import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import chatRoutes from './routes/chat.js';
import authRoutes from './routes/auth.js';

const app = express();
const PORT = 8080;
const defaultAllowedOrigins = ["http://localhost:5173"];
const envAllowedOrigins = (process.env.FRONTEND_URL || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);
const allowedOrigins = [...new Set([...defaultAllowedOrigins, ...envAllowedOrigins])];

app.use(express.json());
app.use(
  cors({
    origin: (origin, callback) => {
      // allow non-browser tools/curl (no origin header)
      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("CORS blocked for this origin"));
    },
  })
);

app.use('/api/auth', authRoutes);
app.use('/api', chatRoutes);

const connectDB = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      console.warn('MONGODB_URI not set; skipping DB connection');
      return;
    }

    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected with Database!');
  } catch (err) {
    console.error('Failed to connect with DB', err);
  }
};

app.listen(PORT, () => {
  console.log(`server running on ${PORT}`);
  connectDB();
});