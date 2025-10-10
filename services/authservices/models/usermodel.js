const mongoose = require('mongoose')

const userschema = new mongoose.Schema({
    fullname:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    mobile:{
        type:String,
        required:true
    },
    careerlevel:{
        type:String,
        enum:['student','fresher','experienced','recruiter'],
        default:'fresher'
    },
    password:{
        type:String,
        required:true
    }
    
},{timestamps:true})

module.exports = mongoose.model('User',userschema)