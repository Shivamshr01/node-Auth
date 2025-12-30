const express = require('express');
const router = express.Router();
const authMiddelware = require("../middelware/auth-middleware")
const adminMiddleware = require("../middelware/adminMiddleware")
const videoUploadMiddleware = require('../middelware/videoUploadMiddleware');
const videoUploadController = require('../contollers/videoUpload')
router.post("/upload",authMiddelware,adminMiddleware,videoUploadMiddleware.single('video'),videoUploadController);
module.exports = router;