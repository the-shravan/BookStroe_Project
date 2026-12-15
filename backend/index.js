import express from 'express';
import dotenv from 'dotenv'
import mongoose from 'mongoose';
import bookRouter from './src/router/bookRoute.js';
import cors from 'cors'
import userRouter from './routes/userRoutes.js';
dotenv.config()

const app = express();
app.use(cors())
app.use(express.json())

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 5000,
        });
        console.log("mongodb connect......")
    } catch (error) {
        console.log("MongoDB connection error:", error.message)
    }
}
await connectDB()

app.use("/book", bookRouter)

app.get('/', (req, res) => {
    res.status(200).json({
        status: true,
        message: "Server is running...",
    })
});

app.use('/user', userRouter)


const port = process.env.PORT || 8000;
app.listen(port, () => {
    console.log("Server is running. .....", port)
});
