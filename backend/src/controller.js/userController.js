
import mongoose from "mongoose";
import User from "../model/userSchema.js";
import bcrypt from 'bcryptjs'

/**
 * Returns false and sends a 503 response when MongoDB is disconnected so queries do not hang buffering.
 */
const ensureDbConnected = (res) => {
    if (mongoose.connection.readyState !== 1) {
        res.status(503).json({
            message: "Database is not connected. Please check MongoDB connection."
        });
        return false;
    }
    return true;
};

export const signup = async (req, res) => {
    try {
        if (!ensureDbConnected(res)) return;

        const { username, email, password } = req.body;

        console.log(req.body);

        if (!username || !email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const existingUser = await User.findOne({ email });
        console.log(existingUser)
        if (existingUser) {
            return res.status(400).json({
                message: "User already exists"
            });
        }
        const hashPassword = await bcrypt.hash(password, 10)

        const newUser = await User.create({
            username,
            email,
            password: hashPassword
        });
        console.log(newUser)
        res.status(201).json({
            message: "User signup successful",
            user: {
                id: newUser._id,
                username: newUser.username,
                email: newUser.email
            }
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

export const login = async (req, res) => {
    try {
        if (!ensureDbConnected(res)) return;

        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "invalid email or password" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "invalid email or password" });
        }

        return res.status(200).json({
            message: "Login successfull",
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}