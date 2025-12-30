const cloudinary = require('../config/cloudinary');

const uploadToCloudinary = async (filepath)=>{
    try{
        const imageUpload = await cloudinary.uploader.upload(filepath);
         return {
            url:imageUpload.secure_url,
            publicId:imageUpload.public_id
         }
    }catch(error) {
        console.error("Cloudinary upload error:", error);
    throw new Error("Cloudinary upload failed");
    }
}

module.exports = uploadToCloudinary;