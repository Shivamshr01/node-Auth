
const Image = require("../models/imageUpload")
const fetchImagesController = async(req,res)=>{
    const page = req.query.page || 1;
    const limit = req.query.limit || 2;
    const skip = (page-1)*limit;
    const sortBy = req.query.sortBy || 'createdAt';
    const sortOrder = req.query.sortOrder = "asc" ? 1: -1;
    const totalImages = await Image.countDocuments();
    const totalPages = Math.ceil(totalImages / limit);
    const sortObj ={};
    sortObj[sortBy]= sortOrder;
    const Images = await Image.find().sort(sortObj).skip(skip).limit(limit);

    if (Images) {
        res.status(200).json({
  success: true,
  currentPage: page,
  totalPages: totalPages,
  totalImages: totalImages,
  images: Images
});
    }
}
module.exports = fetchImagesController;