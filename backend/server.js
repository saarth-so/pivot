import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

import weatherRoutes from './routes/weather.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

//Routes
app.use('/api/weather', weatherRoutes);

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("Connected to MongoDB"))
    .catch(err => console.error(err));