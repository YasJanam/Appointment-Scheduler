const { Schema, model } = require('mongoose');

const UserSchema = Schema({
    username:{
        type: String,
        require: true,
        unique: true
    },
    /*email:{
        type: String,
        require: false,
        
    },*/
    password:{
        type: String,
        require: true        
    },
    timezone:{
        type:String,
        default:'Asia/Tehran',
        require:false
    },
    first_name:{
        type: String,
        require: false
    },
    last_name:{
        type: String,
        require: false
    },
    email:{
        type: String,
        require: false
    },
})

module.exports = model('User', UserSchema);