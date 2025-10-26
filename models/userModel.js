const mongoose = require('mongoose');

// user schema
const userSchema = new mongoose.Schema({
        name:{
            type:String,
            required: true
        },
        email:{
            type: String,
            required: true,
            unique: true
        },
        password:{
            type: String,
            required: true,
            minLength: 8
        },
        confirmPassword:{
            type: String,
            required: true,
            minLength:8,
            validate:{
                validator: function(){
                    return this.password === this.confirmPassword;
                },
                message: "Passwords do not match"
            }
        }
})
 
// Creating User model to interact with mongodb
const User = mongoose.model("User", userSchema);

module.exports = User;