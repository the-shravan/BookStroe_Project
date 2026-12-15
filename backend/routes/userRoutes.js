import express from 'express'
import { signup,login } from '../src/controller.js/userController.js'

const userRouter = express.Router()

userRouter.post('/signup', signup)
userRouter.post('/login',login)
export default userRouter