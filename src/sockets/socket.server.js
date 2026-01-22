const { Server } = require("socket.io");
const cookie = require('cookie');
const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");
const aiService = require('../services/ai.service')
const messageModel = require('../models/message.model')


async function socketInit(httpServer) {
  const io = new Server(httpServer, {
    /* options */
  });

  io.use(async (socket , next)=>{
    const cookies = cookie.parse(socket.handshake.headers?.cookie || "");
    if(!cookies){
      next (new Error("Authentication error : No token provided"))
    }
    try{
      const decode = jwt.verify(cookies.token,process.env.JWT_SECRET_KEY)
      const user = await userModel.findById(decode.id);
      socket.user = user ; 
      next();
    }catch(err){
      next(new Error("Authentication error : Invalid token"))
    }
  })

  io.on("connection", (socket) => {
    console.log("New socket connections:" , socket.id);

    socket.on('ai-message', async (messagePayload)=>{
      await messageModel.create({
        chat : messagePayload.chat,
        user : socket.user._id,
        content : messagePayload.content,
        role : "user"
      })
      const chatHistory = await messageModel.find({
        chat : messagePayload.chat 
      })
      console.log("Chat History :",chatHistory.map(item=>{
        return {
          role : item.role,
          parts : [{text : item.content}]
        }
      }))
      const response = await aiService.generateResponse(messagePayload.content)

      await messageModel.create({
        chat : messagePayload.chat,
        user : socket.user._id,
        content : response,
        role : "model"
      })
      socket.emit('ai-response',{
        content : response ,
        chat : messagePayload.chat
      })
    })
  });
}
module.exports = socketInit
