const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
    destination: function(req,file,cb){
        cb(null,"uploads")
    },
    filename:function(req,file,cb) {
        cb(null,
            file.fieldname+ "-"+Date.now()+path.extname(file.originalname))
    }
})

//checkfilefilter

const checkfilefilter = (req,file,cb)=>{
    if(file.mimetype.startsWith('image')){
        cb(null,true);
    }else{
        cb(new Error('not an image,pls upload a image file'))
    }
}

module.exports  = multer({storage:storage,
    fileFilter:checkfilefilter,
    limits:{
        fileSize:5*1024*1024
    }
})