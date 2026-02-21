import mongoose, { Schema, model } from 'mongoose'
const productSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    catagory: {
        type: String,
        required: true
    },
    status: {
        type: String,
        required: true
    },
    image: {
        type: String,
        required: true
    },
    quantity: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    reviews: [{
        name: {
            type: String,
            required: true

        }, email: {
            type: String,
            required: true
        },
        rating: {
            type: Number,
            required: true
        },
        review: {
            type: String,
            required: true
        }
    }]
}, {
    timestamps: true
});
const Products = model("Products", productSchema);
// console.log(mongoose.models.Profile);
export default Products;