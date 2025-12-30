const express = require('express');
const User = require("../models/user");
const {registerUser,loginUser,getAllData,changePassword} = require('../contollers/auth-contollers')
const authMiddelware = require("../middelware/auth-middleware")

const router = express.Router();

router.post("/register",registerUser);
router.post("/login",loginUser);
router.get("/get",getAllData);
router.post("/change-Password",authMiddelware,changePassword)
module.exports = router;