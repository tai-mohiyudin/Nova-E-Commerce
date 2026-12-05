import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import { connectDB } from './Config/db.js'
import { Routes } from './Routes/Routes.js'
const app = express()

dotenv.config()
app.use(cors())
app.use(express.json())
app.use("/api/v1", Routes);
connectDB()
app.listen(process.env.PORT,()=>{
    console.log("Server Is Running");
    
})