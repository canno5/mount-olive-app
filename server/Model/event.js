import { Schema, model } from 'mongoose'
const eventSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    update: {
        type: Date,
        required: true
    },
    week: {
        type: String,
        required: true
    },
    startTime: {
        type: String,
        required: true
    },
    endTime: {
        type: String,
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
    // view: {
    //     type: String,
    //     required: true
    // },
    // comment: {
    //     type: String,
    //     required: true
    // },
    description: {
        type: String,
        required: true
    },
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
        // required: true
    }
},
// {timestamps: true}
);
const Event = model("Events", eventSchema);
// console.log(mongoose.models.Profile);
export default Event;