import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import connectDB from './configs/db.js';
import 'dotenv/config';
import userRouter from './routes/userRoute.js';

const app = express();
const port = process.env.PORT || 4000;

// Database connection
await connectDB();

const allowedOrigins = [
    'http://localhost:5173',
    // Add other allowed origins here
];

// Middleware configuration
app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: allowedOrigins,
    credentials: true,
    exposedHeaders: ['set-cookie']
}));

// Routes
app.get('/', (req, res) => res.send("API is Working"));
app.use('/api/user', userRouter);

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});