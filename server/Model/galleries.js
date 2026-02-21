import mongoose, { Schema, model } from 'mongoose'
const galySchema = new Schema({
    title: {
        type: String,
        required: true
    },
    img_1: {
        type: String
    },
    img_2: String,
    img_3: String,
    img_4: String,
    img_5: String,
    img_6: String
}, {
    timestamps: true
});
const Gallries = model("Gallries", galySchema);
export default Gallries;