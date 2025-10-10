const mongoose = require('mongoose')

const JobPostSchema = mongoose.Schema({
    JobTitle:{
        type:String,
        required:true
    },
    JobLocation:{
        type:String
    },
    JobType:{
        type:String,
        enum:['Internship','FullTime'],
        default:'FullTime'
    },
    JobDescription:{
        type:String
    },
    ExperienceLevel:{
        type:String,
        enum:['fresher','junior','mid','senior'],
        default:'fresher'
    },
    SkillsRequired:{
        type:[String],
        default:[]
    },
    postedBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    postedDate:{
        type:Date,
        default:Date.now()
    },
    Applicants:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }

})

const JobPost = new mongoose.model('JobPost',JobPostSchema)
module.exports=  JobPost