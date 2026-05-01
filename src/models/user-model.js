import mongoose, { Schema } from "mongoose";
import { MODELS } from "./models.js";
import { hash,compare } from "bcrypt";

const UserSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    lastname: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true,
        match:/^[^\s@]+@[^\s@]+\.[^\s@]+$/
    },
    password: {
        type: String,
        required: true,
        selected: false
    },
    isActive:{
        type:Boolean,
        default:true
    }
},{
    timestamp:true
});

//METODOS DEL MODELO

UserSchema.statics.hashPassword = (PasswordText)=>{
    return hash(PasswordText,7);
};

UserSchema.methods.comparePassword =function (PasswordTxt) {
    return compare(PasswordTxt,this.password);
};

export const User = mongoose.model.User ||mongoose.model(MODELS.USER,UserSchema);




