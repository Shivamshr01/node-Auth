const User = require("../models/user");
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require("dotenv").config();
const registerUser = async (req,res)=>{
    try {

        const{username,email,password,role} = req.body;
        const checkExistingUser = await User.findOne({$or :[{username},{email}]});
        if(checkExistingUser){
           return res.status(409).json({
                success:false,
                message:"User is already existing ,pls register using differnt username or email"
            })
        }

        //generating hashed password

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        //creating a user

        const authUser = new User({
            username,
            email,
            password:hashedPassword,
            role:role || "user"
        });

        await authUser.save();
        if(authUser){
            res.status(201).json({
            success : true,
            message:"User register succesfully"
        })
        }else{
            res.status(400).json({
            success : false,
            message:"Unable to register User"
        })
        }
    } catch (error) {
        res.status(500).json({
            success : false,
            message:"something went wrong"
        })
    }
}

//login user
const loginUser = async (req,res)=>{
    try {
        const {username,password}= req.body;
        //find user whit the username exists or not
        const user = await User.findOne({username});
        
        if(!user){
            return res.status(400).json({
                success:false,
                message:"invalid username"
            })
        }

        const passwordMatched = await bcrypt.compare(password,user.password);

        if(!passwordMatched){
            return res.status(400).json({
                success:false,
                message:"invalid password"
            })
        }

        const accessToken = jwt.sign({
            userId : user._id,
            username : user.username,
            role : user.role
        },"JWT_SECRET_KEY",{expiresIn:'15m'}
    )

    res.status(200).json({
        success:true,
        message:'logged in succesfull',
        accessToken
    })
    } catch (error) {
       return res.status(500).json({
            success : false,
            message:"something went wrong"
        })
    }
}

//change password 
const changePassword = async (req,res)=>{
try {
    const userId = req.userInfo.userId;
//extract old and new password
const {oldPassword,newPassword} = req.body;

//check user existience

const isUser =  await User.findById(userId);
if(!isUser){
    return res.status(400).json({
        success:false,
        message:"Not a valid user"
    })
}

// check if the old password is correct
const isPassword = await bcrypt.compare(oldPassword,isUser.password);

if(!isPassword){
    return res.status(400).json({
        success:false,
        message:"Enter a correct old password"
    })
}

const salt = await bcrypt.genSalt(10);
const newHashesPassword = await bcrypt.hash(newPassword,salt);

isUser.password = newHashesPassword;

await isUser.save();

res.status(200).json({
    success:true,
    message:"Password chnaged successfully"
})

} catch (error) {
    console.log(error);
     return res.status(500).json({
            success : false,
            message:"something went wrong"
        })
}
}
const getAllData = async(req,res)=>{
    try {
    const alldata = await User.find({});
            if(alldata){
                res.status(200).json({
                    success:true,
                    data:alldata
                })
            }
    } catch (error) {
        return res.status(500).json({
            success : false,
            message:"something went wrong"
        })
    }
}

module.exports = {registerUser,loginUser,getAllData,changePassword};