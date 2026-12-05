import mongoose from "mongoose";


const productSchema = new mongoose.Schema({
    name : {
        type : String,
        required : true
    },
      price : {
        type : Number,
        required : true
    },
      description : {
        type : String,
        required : true
    },
      image : {
        type : String
    },
    categoryID: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
  },
})

export const Product = mongoose.model("prouductSchema", productSchema)