const mongoose = require('mongoose');
const Image = require('../models/imageUpload');
const uploadToCloudinary = require('../helper/imageHelper')
const uploadImageController = async(req,res)=>{
    try {
        if(!req.file){
            return  res.status(400).json({
                success:false,
                message:"upload a file first"
            })
        }


        const {url,publicId} = await uploadToCloudinary(req.file.path);

        const newlyUploadedImage = new Image({
            url,
            publicId,
            uploadedBy:req.userInfo.userId
        })

        await newlyUploadedImage.save();

        res.status(200).json({
            success:true,
            message:"image uploaded sucessfully",
            image:newlyUploadedImage
        })
        
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success:false,
            message:"something went wrong"
        })
    }
}

module.exports ={ uploadImageController};