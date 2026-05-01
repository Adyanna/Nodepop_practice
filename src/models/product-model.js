import mongoose, { Schema } from "mongoose";
import { MODELS } from "./models.js";

const productSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    owner: {
        type: Schema.Types.ObjectId,
        ref: MODELS.USER
    },
    price: {
        type:Number,
        required:true,
        min:0

    },
    tags: { type:[String], 
        enum:['work','lifestyle','motor','mobile'],
        validate: (tags) => { return tags.length <= 4; },
        message: "Maximo 4 tags" 
    },
    image :{
        type:String, //solo url
        default:"/images/generic.jpg"
    },
},
{ 
    timestamps: true 
});

export const Product = mongoose.model.Product || mongoose.model(MODELS.PRODUCT,productSchema);