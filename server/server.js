// server.js
import dotenv from 'dotenv';
dotenv.config(); // <-- MOVED TO THE VERY TOP

import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import authRoutes from './routes/auth.js';
import roomRoutes from './routes/rooms.js';

// --- CHECK API KEYS ---
if (!process.env.MONGO_URI) {
    console.error("FATAL ERROR: MONGO_URI is not defined.");
    process.exit(1);
}
if (!process.env.GEOAPIFY_API_KEY) {
    console.warn("WARNING: GEOAPIFY_API_KEY is not defined. Distance calculation will fail.");
}
// ---------------------

const app = express();

// Middleware
app.use(cors()); 
app.use(express.json()); 

// --- MongoDB Connection ---
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Atlas connected successfully! 🚀');
    } catch (error) {
        console.error('MongoDB connection failed:', error.message);
        process.exit(1); 
    }
};

connectDB();

// --- Routes ---
app.get('/', (req, res) => res.send('StayHub API Running'));
app.use('/api/auth', authRoutes);
app.use('/api/rooms', roomRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));