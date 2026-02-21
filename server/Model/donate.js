import mongoose from "mongoose";
const { model, Schema } = mongoose
const DonateSchema = new Schema({
    fname: {
        type: String,
        required: true,
        // unique: true
    },
    lname: {
        type: String,
        // required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    donate: {
        type: String,
        required: true
    },
    date: {
        type: String,
        default: `${new Date().getFullYear()}-${new Date().getMonth()}-${new Date().getDate()}`,
        // type: Date,
        // default: Date.now()
    },
    days: {
        type: Number,
        default: new  Date().getDay(),
    }
},{
    timestamps: true
})
const donateModel = model('donate', DonateSchema);
export default donateModel