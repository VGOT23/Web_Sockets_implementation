const { json } = require('express');
const userModel = require('../models/user.model')
const jwt = require('jsonwebtoken')


async function authUser(req,res,next) {
  const {token} = req.cookies;

  if(!token){
    return res.status(400).json({
        message : "Unauthorized access"
    })
  }

  try {
    const decode = jwt.verify(token,process.env.JWT_SECRET_KEY);
    const user = await userModel.findById(decode.id).select("-password")
    req.user = user ;
    next();
  } catch (error) {
    res.status(400).json({
        message : "Unauthroized"
    })
  }
}

module.exports = {
    authUser
}