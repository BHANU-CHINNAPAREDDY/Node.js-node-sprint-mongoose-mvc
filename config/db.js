const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

// MongoDB credentials
const mongoDBPassword = encodeURIComponent(process.env.MONGODB_PASSWORD);
const database = process.env.DATABASE;
// Connection string
const mongoDBUrl = `mongodb+srv://prakash337251:${mongoDBPassword}@cluster0.dxq7jrp.mongodb.net/${database}?appName=Cluster0`;

const connectDB =async ()=>{
    try{
        await mongoose.connect(mongoDBUrl);
        console.log("Connected to MongoDB.")
    }catch(e){
        console.log("Error connecting MongoDB:", e.message);
        process.exit(1);
    }
};

module.exports = connectDB;