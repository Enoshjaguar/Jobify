const Job = require('../models/JobModel')

const addjob = async(req,res)=>{
    const {JobTitle,JobLocation,JobType,JobDescription,ExperienceLevel,SkillsRequired,postedBy,postedDate,Applicants} = req.body

    try {
        if (!JobTitle || !JobLocation || !JobDescription || !postedBy){
            return res.status(400).json({success:false,message:"all fields are reuired"})
        }

        const newjob = new Job({
            JobTitle,
            JobLocation,
            JobType,

            JobDescription,
            ExperienceLevel,
            SkillsRequired,
            postedBy,
            postedDate: Date.now(),
            Applicants:Applicants || []
        })

        const savedjob = await newjob.save()
        return res.status(200).json({success:true,message:"job saved successfully",savedjob})
    } catch (error) {
        console.error("error adding job",error.message)
        return res.status(500).json({message:"internal server error"})
    }
}


module.exports = {addjob}