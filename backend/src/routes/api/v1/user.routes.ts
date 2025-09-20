import { currentUser } from '@/controller/v1/user.controller';
import { authMiddleware } from '@/middlewares/authMiddleware';
import express from 'express'

const userRouter = express.Router()

userRouter.get("/me", authMiddleware, currentUser);

export default userRouter