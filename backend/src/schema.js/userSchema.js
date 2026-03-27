import mongoose from "mongoose";
import bcrypt from "bcrypt";
const userSchema=new mongoose.Schema({
    name:{
        type:String,
        trim:true
    },
     email:{
        type:String,
        trim:true,
        unique:[true,"Already exist"],
        required:true
    },
     mobile:{
        type:Number,
        trim:true,
    },
     password:{
        type:String,
        trim:true,
        required:true
    }
},{timestamps:true});

userSchema.pre('save',async function(){
   if(!this.isModified("password")) return;
   this.password=await bcrypt.hash(this.password,10)
})


export const User=mongoose.model("User",userSchema);
