const express = require('express');
const authMiddelware = require("../middelware/auth-middleware")
const adminMiddleware = require("../middelware/adminMiddleware")
const router = express.Router();
router.get("/welcome",authMiddelware,adminMiddleware,(req,res)=>{
    res.json({
        message:"welcome to admin page"
    })
});
module.exports = router;