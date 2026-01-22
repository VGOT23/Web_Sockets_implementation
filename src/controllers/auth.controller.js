const { default: mongoose } = require("mongoose");
const userModel = require("../models/user.model");
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

async function registerUser(req,res) {
    const {fullname: {firstName , lastName}, email , password} = req.body;
    
    const userExisted = await userModel.findOne({
        email
    })

    if(userExisted) {
        return res.status(400).json({
            message : "user existed already"
        })
    }
    const hashpassword = await bcrypt.hash(password,10);
    const user = await userModel.create({
        fullname : {
            firstName,lastName
        }
        , email : email,
        password : hashpassword
    })
    const token = jwt.sign({id :user._id},process.env.JWT_SECRET_KEY);
    res.cookie("token",token);

    res.status(201).json({
        message :"User regestered successfully",
        user : {
            email : user.email,
            id : user._id,
            fullname : user.fullname
        }
    })
}

async function loginUser(req,res) {
    const {email,password} = req.body;
    
    const user = await userModel.findOne({email});
    if(!user) {
        return res.status(401).json({
            message : "Invalid email or Password"
        })
    }

    const isPasswordValid = await bcrypt.compare(password,user.password);

    if(!isPasswordValid) {
        return res.status(400).json({
            message : "invaild email or password"
        })
    }

    const token = jwt.sign({id : user._id},process.env.JWT_SECRET_KEY)
    res.cookie("token",token);

    res.status(200).json({
        message : "user login successfully",
        user : {
            fullname : user.fullname,
            email : user.email,
            id : user._id,
        }
    })
    
}

module.exports = {
    registerUser,loginUser
}