const adminMiddleware = (req,res,next)=>{
    
    if(req.userInfo.role !== "admin"){
        return res.status(403).json({
            sucess:false,
            message:"access denied ,pls get admin rights"
        })
    }
    next();
}

module.exports = adminMiddleware;