const mongoose = require("mongoose");
const validator = require("validator");

const userSchema = new mongoose.Schema({
    firstName:{
        type: String,
        required: true,
    },
    lastName:{
        type: String,
        required: true,
    },
    email:{
        type: String,
        required: true,
        unique: true,
        validate: [validator.isEmail, 'Enter a valid email address'],
    },
    password:{
        type: String,
        required: true,
    },
    token:{
        type: String,
    },
    role: {
        type: String,
        enum: ['ADMIN', 'USER'],
        default: 'USER',
    },
    avatar: {
        type: String,
        default:'/uploads/profile.png',
    }
})

const userModel = mongoose.model("User", userSchema);
module.exports = userModel;