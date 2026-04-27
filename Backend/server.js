import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import chatRoutes from './routes/chat.js';
import authRoutes from './routes/auth.js';

const app = express();
const PORT = 8080;

app.use(express.json());
app.use(cors());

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