import { Schema, model } from 'mongoose'
const schema = new Schema({
    title: {
        type: String,
        required: true
    },status: {
        type: String,
        required: true
    },
    file: {
        type: String,
        // required: true
    },description: {
        type: String,
        required: true
    }
}, {
    timestamps: true
});
const Carasouel = model("Carasouel", schema);
export default Carasouel;