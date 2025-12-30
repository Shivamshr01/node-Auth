const cloudinary = require('../config/cloudinary');

const uploadVideoToCloudinary = async (filePath) => {
  try {
    const videoUpload = await cloudinary.uploader.upload(filePath, {
      resource_type: "video",
      folder: "uploadVideos"
    });

    return {
      url: videoUpload.secure_url,
      publicId: videoUpload.public_id
    };
  } catch (error) {
    console.error("Cloudinary video upload error:", error);
    throw new Error("Cloudinary upload failed");
  }
};

module.exports = uploadVideoToCloudinary;
