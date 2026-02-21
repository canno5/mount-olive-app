import mongoose, { Schema, model } from 'mongoose'
const miniSchema = new Schema({
    title: {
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
    }
}, {
    timestamps:true
});
const Minitries = model("Minitries", miniSchema);
export default Minitries;