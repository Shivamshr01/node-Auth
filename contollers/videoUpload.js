const mongoose = require('mongoose');
const Video = require('../models/videoUpload');
const uploadVideoToCloudinary = require("../helper/videoHelper")
const videoUploadController = async (req,res)=>{
    try {

        if(!req.file){
        return res.status(400).json({
            success:false,
            message:"pls upload a video file first"
        })
    }

    const {url,publicId}= await uploadVideoToCloudinary(req.file.path);

    const UploadedVideo = new Video({
        url,
        publicId,
        uploadedBy:req.userInfo.userId
    })

    await UploadedVideo.save();

     return res.status(201).json({
      success: true,
      message: "Video uploaded successfully",
      data: UploadedVideo
    });
        
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success:false,
            message:"something went wrong"
        })
    }
}

module.exports=videoUploadController;