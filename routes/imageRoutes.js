const express = require('express');
const router = express.Router();
const authMiddelware = require("../middelware/auth-middleware")
const adminMiddleware = require("../middelware/adminMiddleware")
const uploadMiddleware = require('../middelware/uploadMiddleware')
const { uploadImageController } = require("../contollers/image-Upload");
const imageDeleteController = require("../contollers/imageDelete")
const fetchImagesController = require("../contollers/getImages")
//upload a image
router.post("/upload",authMiddelware,adminMiddleware,uploadMiddleware.single('image'),uploadImageController);
router.delete("/:id",authMiddelware,adminMiddleware,imageDeleteController);
router.get("/get",fetchImagesController);


module.exports = router;