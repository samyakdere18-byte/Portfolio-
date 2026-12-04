import mongoose from 'mongoose';

let isDbConnected = false;

export const connectDB = async () => {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/samyak_portfolio';
  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 3000,
    });
    isDbConnected = true;
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return true;
  } catch (error) {
    isDbConnected = false;
    console.warn(
      `MongoDB unavailable (${error.message}). Running API with in-memory fallback dataset.`
    );
    return false;
  }
};

export const getDbStatus = () => isDbConnected && mongoose.connection.readyState === 1;
