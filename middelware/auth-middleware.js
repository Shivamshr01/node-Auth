const jwt = require('jsonwebtoken');
const authMiddelware = (req,res,next)=>{
    const authToken = req.headers['authorization'];
    const token = authToken && authToken.split(" ")[1];
    if(!token){
       return res.status(401).json({
            success:false,
            message:"access denied, pls login first"
        })
    }
    try {
        const decodedToken = jwt.verify(token,"JWT_SECRET_KEY");
        req.userInfo = decodedToken;
        next();
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:"access denied, pls login first"
        }) 
    }
}

module.exports = authMiddelware;