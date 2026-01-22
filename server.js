require('dotenv').config()
const app = require('./src/app')
const connectDB = require('./src/db/db')
const socketInit = require('./src/sockets/socket.server')
const httpSever = require("http").createServer(app);

connectDB();
socketInit(httpSever)

httpSever.listen(3000,()=>{
    console.log("Server is running on port 3000")
})