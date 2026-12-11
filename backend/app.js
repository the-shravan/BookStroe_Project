import express from 'express'
import dotenv from 'dotenv'
import connectDB from './database/db.js';
import route from './routes/userRoutes.js';

dotenv.config();
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api/user', route);


connectDB()

const port = process.env.PORT || 5000
app.listen(port, () => {
    console.log("server is running........", port)
})