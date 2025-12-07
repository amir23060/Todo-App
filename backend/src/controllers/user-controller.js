const User = require("../model/user-model")
const bcrypt =require("bcrypt")
const register=async(req,res)=>{
    try{
        const {name,email,password}=req.body
        const existingUser= await User.findOne({email})
        if(existingUser){
           return res.status(400).json({message:"A account with this email already exist"})
        }
        const hashedPassword = await bcrypt.hash(password,10)
        const user = new User({name,email,password:hashedPassword})
        await user.save()
        res.status(201).json({message:"Account created",user})

    }catch(error){
        res.status(500).json({message:"Server error:", error})
    }
}
const login=async(req,res)=>{
    try{
        const {email,password}=req.body
        const user = await User.findOne({email})
        if(!user){
            return res.status(404).json({message:"User not found"})
        }
        const isMatch= await bcrypt.compare(password,user.password)
        if(!isMatch){
            return res.status(404).json({message:"Incorrect password"})
        }
        res.status(200).json({message:"Login succesfull", user})
    }catch(error){
        res.status(500).json({message:"Server error:", error})
    }
}
const getUserById=async(req,res)=>{
    try{
        const {id}= req.params
        const user = await User.findById(id)
        if(!user){
            return res.status(404).json({message:"User not found"})
        }
        res.status(200).json({message:`Welcome ${user.name} `,user})
    }catch(error){
        res.status(500).json({message:"Server error:", error})
    }
}
const updateUser=async()=>{
    try{
        const {id}=req.params
        const {name,email,oldPassword,password}=req.body
        const user = await User.findById(id)
        const isMatch = await bcrypt.compare(oldPassword,user.password)
        if(!isMatch){
          return  res.status(400).json({message:"Incorrect password"})
        }
        const updatedUser=await User.findByIdAndUpdate(id,{name,email,password})
        res.status(200).json({message:"Update succesfull",updatedUser})
        

    }catch(error){
        res.status(500).json({message:"Server error:", error})
    }
}
module.exports={register,login,getUserById,updateUser}