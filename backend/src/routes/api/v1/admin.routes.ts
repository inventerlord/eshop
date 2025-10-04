import { currentUser } from '@/controller/v1/admin.controller';
import { authAdminMiddleware } from '@/middlewares/authMiddleware';
import express from 'express'

const adminRouter = express.Router()

adminRouter.get("/me", authAdminMiddleware, currentUser);

export default adminRouter