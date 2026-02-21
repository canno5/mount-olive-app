import mongoose, { Schema, model } from 'mongoose'
const newSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    update: {
        type: Date,
        required: true
    },
    author: {
        type: String,
        required: true
    },
    image: {
        type: String,
        // required: true
    },
    description: {
        type: String,
        required: true
    },
    // view: {
    //     type: String,
    //     required: true
    // },
    // comment: {
    //     type: String,
    //     required: true
    // },
    comments: [{
        comment: {
            type: String,
            required: true
        },
        name: {
            type: String,
            required: true
        },
        email: {
            type: String,
            required: true
        },
        website: {
            type: String,
            required: true
        }
    }],
    views: {
        type: Number,
        default: 0
        // required: true
    }
});
const News = model("News", newSchema);
// console.log(mongoose.models.Profile);
export default News;