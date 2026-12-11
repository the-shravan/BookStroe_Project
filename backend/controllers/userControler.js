// jaha per business logic likha jayegha
import bcrypt from 'bcryptjs'
import user from "../models/usermodle.js"

export const register = async (req, res) => {

    try {
        const { fistname, lastname, email, password } = req.body || {};

        if (!fistname || !lastname || !password || !email) {
            return res.status(400).json({
                status: false,
                message: "All field are required................"
            })
        }
        const users = await user.findOne({ email })
        if (users) {
            return res.status(400).json({
                status: false,
                message: "user alerady exist..........."
            })
        }
        const hasedPassword = await bcrypt.hash(password, 10)
        const newUser = await user.create({
            fistname,
            lastname,
            email,
            password: hasedPassword
        })
        return res.status(200).json({
            status: true,
            message: "user register successfull....",
            data: newUser
        })
    } catch (error) {
        res.status(500).json({
            status: false,
            message: error.message
        })
    }
}