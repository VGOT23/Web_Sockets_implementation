const mongoose = require('mongoose')

const userScehma = new mongoose.Schema({
    email : {
        type : String ,
        require : true ,
        unique : true 
    },
    fullname : {
        firstName : {
            type : String , 
            required : true 
        },
        lastName : {
            type : String ,
            required : true 
        }
    },
    password : {
        type : String
    }
},{
    timestamps : true
}
)

const userModel = mongoose.model('user',userScehma)

module.exports = userModel;