import User from "../model/user.model.js";

import { z } from "zod"
const userSchema=z.object({
    email:z.string().email({message:"Invaid email address"}),
    username:z.string().min(3,{message:"usernameatlest 3 charaters long"}),
    password:z.string().min(6,{message:"password atleast 6 charaters long"})

})

export const register = async(req,res)=>{
    try{
     const {email,username,password}=req.body;
    //  const email=req.body.email;
    //  const password=req.body.password;
    //  const username=req.body.username;

    if(!email|| !username||!password){
        return  res.status(400).json({menubar:"All fields arerequired"})
    }
    const validation =userSchema.safeParse({email,username,password});
    if(!validation.success){
        return res.status(400).json({errors: validation.error.errors});
    }

    const user =await User.findOne({email})
    if(user){
        return res.status(400).json({message:"user already exists"});
    }
    const newUser=new User({email,username,password});
    await newUser.save()
    if(newUser){
        res.status(201).json({message:"User registered succesfully",newUser});
    }
     }
    catch(error){
        console.log(error)
        res.status(500).json({message:"error registering user",})
    }

}
export const login =(req,res)=>{
    console.log("Login function called");
}

export const Logout=(req,res)=>{
    console.log("Logout function called")
}