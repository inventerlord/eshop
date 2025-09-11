import express from 'express'
import mainRouter from './main/main.routes'

const router = express.Router()

router.use('/', mainRouter)

export default router