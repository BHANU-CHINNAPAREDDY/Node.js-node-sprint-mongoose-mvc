const Product = require('../models/productModel');

const createProduct = async(req, res, next)=>{
    const productDetails = req.body;
    try{
        const newProduct = await Product.create(productDetails);
        return res.status(200).json({
            success: true,
            message:"product created successfully",
            data: newProduct
        });
    }catch(error){
        next(error);
    }
};

const getAllProducts = async(req, res, next)=>{
    try{
        const products = await Product.find();
        if(products.length == 0){
            return res.status(404).json({
                success: false,
                message: "No products found",
            });
        }
        return res.status(200).json({
            success: true,
            message:"fetched all products successfully",
            data: products
        });
    }catch(error){
        next(error);
    }
};

const getProductById = async (req, res, next)=>{
    const productId = req.params.productId;
    try{
        const product = await Product.findById(productId);
        if(product){
            return res.status(200).json({
                success: true,
                message:"Product fetched successfully.",
                data: product
            });
        }
        return res.status(404).json({
            success:false,
            message: "Product not found"
        });
    }catch(error){
        next(error);
    }
};

const deleteProduct = async(req, res, next)=>{
    const productId = req.params.productId;
    try{
        const deletedProduct = await Product.findByIdAndDelete(productId);
        if(deletedProduct){
            return res.status(200).json({
                success: true,
                message:"Product deleted successfully",
                data: deletedProduct
            });
        }
        else{
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }
    }catch(error){
        next(error);
    }
};

module.exports ={createProduct, getAllProducts, getProductById, deleteProduct}
