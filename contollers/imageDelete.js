const Image = require('../models/imageUpload');
const cloudinary = require('../config/cloudinary')
const imageDeleteController = async(req,res)=>{
try {
        const imageId = req.params.id;
    const userId = req.userInfo.userId;
//check image existence
const isImage = await Image.findById(imageId);

if(!isImage){
    return res.status(404).json({
        success:false,
        message:"Image not found"
    });
}

if(isImage.uploadedBy.toString() !== userId){
    return res.status(400).json({
        success:false,
        message:"You are not authorised to Delete this image"
    })
}

await cloudinary.uploader.destroy(isImage.publicId);

await Image.findByIdAndDelete(imageId);

res.status(200).json({
    success:true,
    message:"image deleted successfully"
})
} catch (error) {
    console.log(error);
    res.status(500).json({
        success:false,
        message:"something went wrong"
    })
}
}

module.exports = imageDeleteController;