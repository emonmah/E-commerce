const{Schema, model} = require('mongoose')
const bcrypt = require('bcrypt')
const userSchema = new Schema({
    name:{
        type: String,
        required: true,
        trim: true,
    },
    phone:{
        type: String,
        required: true,
        trim: true,
        unique: true
    },
    email:{
        type: String,
        required: true,
        trim: true,
        unique: true
    },
    password:{
        type: String,
        required: true,
        trim: true,
        minlength: 6,
        set: (v)=> bcrypt.hashSync(v, bcrypt.genSaltSync(10))
    },
    image:{
        type: String,
    },
    address:{
        type: String
    },
    isAdmin:{
        type: Boolean,
        default: false
    },
    isBaned:{
        type: Boolean,
        default: false
    }
},{timestamps: true})

const User = model('User', userSchema)

module.exports = User