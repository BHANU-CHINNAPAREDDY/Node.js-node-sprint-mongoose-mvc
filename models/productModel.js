const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name:{
        type: String,
        required: [true, "Product name required"],
        unique: [true, "Product Name should be unique"],
        maxLength:[40, "Product name should be within 40 characters"]
    },
    price:{
        type: Number,
        requred: [true, "Product price required"],
        validate: {
            validator: function(){
                return this.price >0;
            },
            message:"Product price should be a positive number"
        }
    },
    categories:{
        type:String,
        required: true
    },
    productImages:{
        type:[String],
    },
    avgRating: Number,
    discountedPrice:{
        type: String,
        validate:{
            validator: function(){
                return this.discountedPrice < this.price;
            },
            message: "Discounted price must be less than actual price"
        }
    }
});

const Product = mongoose.model("Product", productSchema);

module.exports = Product;