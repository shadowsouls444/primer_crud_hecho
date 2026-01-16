import express from 'express'
import obraRoute from './routes/obraRoutes'

const app = express()

app.use(obraRoute)

export default app