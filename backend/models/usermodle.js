import mongoose from "mongoose";

const schema = new mongoose.Schema({
    email: { type: String, required: true },
    lastname: { type: String, required: true },
    fistname: { type: String, required: true },
    profilePic: { type: String, default: "" },
    profilePicPublic: { type: String, default: "" },
    password: { type: String, required: true },
    role: {
        type: String, enum: ["user", "admin"],
        default: "user"
    },
    token: { type: String, default: null },
    isVarified: { type: Boolean, default: false },
    isLogin: { type: Boolean, default: false },
    otp: { type: String, default: null },
    otpExpery: { type: String, default: null },
    address: { type: String },
    city: { type: String },
    phoneno: { type: String },
}, { timestamps: true })


const user = mongoose.model("Users", schema)
export default user