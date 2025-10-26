const User = require("../models/userModel");

const createUser = async(req, res, next)=>{
    const userDetails = req.body;
    try{
        const newUser = await User.create(userDetails)
        return res.status(200).json({
            success: true,
            message:"user created successfully",
            data: newUser
        });
    }catch(error){
        next(error);
    }
};

const getAllUsers = async(req, res, next)=>{
    try{
        const users = await User.find();
        if(users.length == 0){
            return res.status(404).json({
                success: false,
                message: "No users found",
            });
        }
        return res.status(200).json({
            success: true,
            message:"fetched all users successfully",
            data: users
        });
    }catch(error){
        next(error);
    }
};

const getUserById = async (req, res, next)=>{
    const userId = req.params.userId;
    try{
        const user = await User.findById(userId);
        if(user){
            return res.status(200).json({
                success: true,
                message:"User fetched successfully.",
                data: user
            });
        }
        return res.status(404).json({
            success:false,
            message: "User not found"
        });
    }catch(error){
        next(error);
    }
};

const deleteUser = async(req, res, next)=>{
    const userId = req.params.userId;
    try{
        const deletedUser = await User.findByIdAndDelete(userId);
        if(deletedUser){
            return res.status(200).json({
                success: true,
                message:"User deleted successfully",
                data: deletedUser
            });
        }
        else{
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }
    }catch(error){
        next(error);
    }
};

module.exports ={createUser, getAllUsers, getUserById, deleteUser}