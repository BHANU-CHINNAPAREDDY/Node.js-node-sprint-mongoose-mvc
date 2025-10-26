const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const productRoutes = require("./routes/productRoutes");

dotenv.config();
connectDB();

const app= express();
app.use(express.json());

app.get('/', (req, res)=>{
    return res.status(200).json({
        success: true,
        message: "Welcome to Mongoose CRUD API..."
    })
});

// Handling user routes
app.use("/api/users/",userRoutes);
// handling Product routes
app.use("/api/products/", productRoutes);

app.use((err, req, res, next)=>{
    console.log("Error", err);
    return res.status(500).json({
        success: false,
        message: err.message || "Internal Server Error"
    });
});

app.use((req, res, next)=>{
    return res.status(404).json({
        success:false,
        message: `Route not found ${req.url}`
    })
})

const port = process.env.PORT;
app.listen(port, ()=>{
    console.log(`Server running on port ${port}`);
});