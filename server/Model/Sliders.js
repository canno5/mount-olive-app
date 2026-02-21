import { Schema, model } from 'mongoose'
const schema = new Schema({
    title: {
        type: String,
        required: true
    },
    short_title: {
        type: String,
        required: true
    },
    status: {
        type: String,
        required: true
    },
    file: {
        type: String,
        // required: true
    },
    // update: {
    //     type: Date,
    //     required: true
    // },
    description: {
        type: String,
        required: true
    }
}, {
    timestamps: true
});
// console.log(models);
const Sliders = model("Sliders", schema);
export default Sliders;