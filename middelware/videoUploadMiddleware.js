const multer = require('multer');
const path = require('path');
const storage =  multer.diskStorage({
    destination:function(req,file,cb){
        cb(null,"uploadVideos");
    },
    filename: function(req,file,cb){
        cb(null, file.fieldname+"-"+Date.now()+path.extname(file.originalname))
    }
})

const checkfilefilter = (req,file,cb)=>{
    if(file.mimetype.startsWith("video")){
        cb(null,true)
    }else{
        cb(new Error("pls upload a video file"))
    }
}

module.exports = multer({storage:storage,
    fileFilter:checkfilefilter,
   limits: {
    fileSize: 50 * 1024 * 1024, // 50MB for video
  }
})