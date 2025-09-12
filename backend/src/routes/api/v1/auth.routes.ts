import { register } from '@/controller/v1/auth.controller'
import { all } from '@/middlewares/trimRequestMiddleware'
import express from 'express'

const authRouter = express.Router()

authRouter.post('/register', all, register);

export default authRouter