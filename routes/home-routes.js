const express = require('express');
const authMiddelware = require("../middelware/auth-middleware")
const router = express.Router();

router.get("/welcome",authMiddelware,(req,res)=>{
    const {userId,username,role}= req.userInfo;
    res.json({
        message:"welcome to home page",
        user:{
            userId:userId,
            username:username,
            role:role
        }
    })
})

module.exports = router;