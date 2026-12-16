import  mongoose  from "mongoose";
import { Application } from "../models/application.model.js";
const createApplication=async(req,res)=>{
    try{
    const{job_title,company_name,location,application_status,application_date,job_description,job_posting_link}=req.body;
    if(!job_title||!company_name||!location||!application_status||!application_date||!job_description){
        return res.status(400).json({
            "success":false,
            "message":"all required fields need to be fulfilled "
        });
    };
    const applicationform=await Application.create({
    job_title,
    company_name,
    location,
    application_status,
    application_date,
    job_description,
    job_posting_link,
    user: req.user.id
    })
    res.status(201).json({
        "success":true,
        "message":"Application created successfully",
        application:applicationform
    });
}
catch(error){
    console.error("Create application error:", error);
    return res.status(500).json({
        "success":false,
        "message":"Some error occured while saving application data"
    });
};
};
const getApplications=async(req,res)=>{
    try{
        const filter={};
        filter.user=req.user.id;
        if(req.query.status){
            filter.application_status=req.query.status;
        };
        if(req.query.search){
            filter.$or=[
                {company_name:{$regex:req.query.search,$options:"i"}},
                {job_title:{$regex:req.query.search,$options:"i"}}
            ];
        };
            const sortOrder = req.query.sort === "oldest" ? 1 : -1;
    const dashboarddata=await Application.find(filter).sort({application_date:sortOrder});
    res.status(200).json({
        "success":true,
        "message":"Application data retrieved successfully",
        applications:dashboarddata
    });
}
catch(error){
    console.error("Retrival error:",error);
    return res.status(500).json({
        "success":false,
        "message":"Some error occurred while retrieving data"
    })
};

}
const updateApplications = async (req, res) => {
    try {
        const {
            job_title,
            company_name,
            location,
            application_status,
            application_date,
            job_description,
            job_posting_link
        } = req.body;

        const updatedData = await Application.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.id
            },
            {
                $set: {
                    job_title,
                    company_name,
                    location,
                    application_status,
                    application_date,
                    job_description,
                    job_posting_link
                }
            },
            {
                returnDocument:"after",
                runValidators: true
            }
        );

        if (!updatedData) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Application updated successfully",
            application: updatedData
        });

    } catch (error) {
        console.error("Update error:", error);

        return res.status(500).json({
            success: false,
            message: "Error while updating application"
        });
    }
};
const deleteApplication=async(req,res)=>{
    try{
    const deletedData= await Application.findOneAndDelete(
        {
            _id:req.params.id,
            user:req.user.id
        }
    );
    if(!deletedData){
        return res.status(404).json({
            "success":false,
            "message":"Application not found"
        });
    }
        res.status(200).json({
            "success":true,
            "message":"Application got deleted"
        });

    }
    catch(error){
        console.error("Deletion error:",error);
        return res.status(500).json({
            "success":false,
            "message":"Some error occurred while deleting data"
        });
    }
};
const getDashboardStats = async (req, res) => {
    try {
        const statistics = await Application.aggregate([
            {
                $match: {
                    user:new mongoose.Types.ObjectId(req.user.id)
                }
            },
            {
                $group: {
                    _id:"$user",
                    totalApplications:{ $sum: 1 },
                    applied:{
                        $sum:{$cond:[{$eq: ["$application_status", "applied"] }, 1, 0] }
                    },
                    assessment:{
                        $sum:{$cond:[{$eq: ["$application_status", "assessment"] }, 1, 0] }
                    },
                    interview:{
                        $sum:{$cond:[{$eq: ["$application_status", "interview"] }, 1, 0] }
                    },
                    selected:{
                        $sum:{$cond:[{$eq: ["$application_status", "selected"] }, 1, 0] }
                    },
                    rejected:{
                        $sum:{$cond:[{$eq: ["$application_status", "rejected"] }, 1, 0] }
                    }
                }
            }
        ]);

        return res.status(200).json({
            success: true,
            statistics: statistics[0] || {
                totalApplications: 0,
                applied: 0,
                assessment: 0,
                interview: 0,
                selected: 0,
                rejected: 0
            }
        });

    } catch (error) {
        console.error("Dashboard statistics error:", error);

        return res.status(500).json({
            success: false,
            message: "Error while retrieving dashboard statistics"
        });
    }
};
export {createApplication,getApplications,updateApplications,deleteApplication,getDashboardStats};