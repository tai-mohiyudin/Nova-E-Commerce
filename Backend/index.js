// import express from 'express'
// import dotenv from 'dotenv'
// import cors from 'cors'
// import { connectDB } from './Config/db.js'
// import { Routes } from './Routes/Routes.js'
// const app = express()

// dotenv.config()
// app.use(cors())
// app.use(express.json())
// app.use("/api/v1", Routes);
// connectDB()
// app.listen(process.env.PORT,()=>{
//     console.log("Server Is Running");
    
// })
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { connectDB } from './Config/db.js';
import { Routes } from './Routes/Routes.js';

dotenv.config();

const app = express();

app.use(cors({
    origin: [
        "https://nova-e-commerce-k9xc.vercel.app",
        "http://localhost:5173"
    ],
    credentials: true
}));
app.use(express.json());

app.use('/api/v1', Routes);
app.listen(process.env.PORT,()=>{
     console.log("Server Is Running");
 })



connectDB();

export default app;
