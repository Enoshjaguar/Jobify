const User = require('../models/usermodel')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const dotenv = require('dotenv')
dotenv.config()
const jwtsecret = process.env.JWT_SECRET
const usersignup = async(req,res)=>{
    try {
        const user = {fullname,email,mobile,careerlevel,password} = req.body
        const existeduser = await User.findOne({email})
        if(existeduser){
            console.log("user already exists")
            return res.status(400).json({message:"user already exists please login"})
        }
        const hashedpassword = await bcrypt.hash(password,10)
        const newuser = new User({fullname,email,mobile,careerlevel,password:hashedpassword})
        await newuser.save()
        if(newuser){
            console.log("new user saved")
            return res.status(200).json({message:"new user saved",newuser:newuser})
        }
        else{
            console.log("user saving failed")
            return res.status(400).json({message:"user saving failed"})
        }
    } catch (error) {
        console.error("error saving user",error.message)
        return res.status(500).json({message:"error saving the user",error})
        
    }
}


const userlogin = async(req,res)=>{
    try {
        const {email,password} = req.body
        const user = await User.findOne({email})
        if(!user){
            console.log("user not found")
            return res.status(401).json({message:"user not found please signup"})
        }
        const isMatch = await bcrypt.compare(password,user.password)
        if(!isMatch){
            return res.status(401).json({ message: "Invalid password" });
        }
        const token = jwt.sign(jwtsecret,user.id)
        console.log("User login successful");
    return res.status(200).json({ message: "User login successful", user,token:token });
    } catch (error) {
        console.error("error login ",error.message)
        return res.status(400).json({message:"error user login",error})
        
    }
}

module.exports = {usersignup,userlogin}