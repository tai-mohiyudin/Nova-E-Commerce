import express from 'express';
import mongoose from 'mongoose';



export const connectDB = async()=>{
        try {
            await mongoose.connect(process.env.MONGO_URL)
            console.log("MongoDB Connect");
            
        } catch (error) {
            console.log(`Error Getting MongoDB Connect${error.message} `);
            
        }
}
