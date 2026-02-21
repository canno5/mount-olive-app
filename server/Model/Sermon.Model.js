import mongoose, { Schema, model } from 'mongoose';

const sermonSchema = new Schema({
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
    topic: {
        type: String,
        required: true
    },
    book: {
        type: String,
        required: true
    },
    series: {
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
    audiofile: {
        type: String,
        // required: true
    },
    videofile: {
        type: String,
        // required: true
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
        require: true
    }
}, {
    timestamps: true
});
// sermonSchema.pre("save", function (next) {
//     // console.log(this);
//     // console.log('canno');
//     // console.log(this.counter);
//     // let counter = 0;
//     // console.log(this.counter);
//     // this.counter = counter+=1;
//     // console.log(this.counter);
//     next();
//     // this.counter = counter;
// });
// sermonSchema.methods.messageComment = async function(next){
// sermonSchema.methods.messageComment = async function (id, data) {
//     try {
// console.log(id);
// console.log(data);
// console.log(this._id.toString());
// // if(this.id)
// sermonSchema.add({comments:[{ name: 'string', color: 'string', price: 'number'}]});
// this.save();
// ToySchema.add({ name: 'string', color: 'string', price: 'number' });
// this.comments.comment = "canno";
// console.log(this);
// this.save();
// console.log('canno');
//     } catch (er) {
//         console.log('The Err ' + err);
//     }
//     // next();
// }
const sermonModel = mongoose.models.sermons || model('sermons', sermonSchema);
// const sermonModel = model('sermons', sermonSchema);
// console.log(mongoose.models.sermons);
export default sermonModel;