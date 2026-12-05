import mongoose from "mongoose";

export const CatagorySchema = new mongoose.Schema({
    name : {
        type : String,
        required : true
    }
});


export const Catagory = mongoose.model("caragorySchema", CatagorySchema)