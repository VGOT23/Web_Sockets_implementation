const mongoose = require('mongoose')

async function connectDB() {
    try{
        await mongoose.connect(process.env.MONGO_URI)
    }catch(err){
        console.log("Error while connecting to the data base",err);
    }
}

module.exports = connectDB;