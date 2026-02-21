import mongoose, { Schema, model } from 'mongoose';
import validator from 'validator'
// import { minLength } from 'zod';
// import { validate } from './admin';

// validator.iMob
const schema = new Schema({
    name: {
        type: String,
        // required: true,
        // minLength: [3, "Please Alleast 3 char"],
        // maxLength: [20, "Please Alleast 20 char"],
        unique: true,
    },
    title: {
        type: String,
        // minLength: [3, "Please Alleast 3 char"],
        // maxLength: [20, "Please Alleast 20 char"],

        // required: true
    },
    link: {
        type: String,
        // minLength: [3, "Please Alleast 3 char"],
        // maxLength: [20, "Please Alleast 20 char"],
        // required: true
    },
    // image: {
    //     type: String,
    //     default: "defauktplaceholder.jpg"
    // },
    phone: {
        type: String,
        // required: true,
        // minLength: [3, "Please Alleast 3 char"],
        // maxLength: [20, "Please Maximum 20 char"],
        unique: true,
        validate: (val) => {
            if (!validator.isMobilePhone(val)) {
                throw new Error("Please Provide Valide Phone Number")
            }
        }
    },
    email: {
        type: String,
        // required: true,
        // minLength: [3, "Please Alleast 3 char"],
        // maxLength: [20, "Please Maximum 20 char"],
        // unique: [true, "Please Unique Email Address"],
        unique: true,

        // validate: (val) => {
        //     if (!validator.isEma(val)) {
        //         throw new Error("Please Provide Valide Email Address")
        //     }
        // //     // console.log("This Profile Modal "+ val)
        // }
    },
    education: {
        type: String,
        // minLength: [3, "Please Alleast 3 char"],
        // maxLength: [20, "Please Maximum 20 char"]
        // required: true
    },
    description: {
        type: String,
        // minLength: [3, "Please Alleast 3 char"],
        // maxLength: [20, "Please Maximum 20 char"]
        // required: true
    },
    profile: {
        type: String,
        // required: true
        // default: ""
    },
    join: {
        type: String,
        // minLength: [3, "Please Alleast 3 char"],
        // maxLength: [20, "Please Maximum 20 char"],
        // required: true
    },
    overview: {
        type: String,
        // minLength: [3, "Please Alleast 3 char"],
        // maxLength: [20, "Please Maximum 20 char"],
        // required: true
    },
    // counter:{
    //     type: Number,
    //     default: 0,
    //     // required: true
    // }
}, {
    timestamps: true
});

// schema.pre("save",function(next){
//     // console.log(this._id);
//     // this.counter += 1;
//     // console.log(this.counter);
//     next();
// })

// schema.create
const Profile = model("Profile", schema);
// console.log(mongoose.models.Profile);
export default Profile;
// export {schema}