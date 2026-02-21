const { Schema, model } = require("mongoose");
const validator = require("validator");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
// const bcrypt = require("bcrypt")
const schema = new Schema({
    email: String,
    password: String
    // type: String,
    // required: true,
    // minLength: [3, "Email is must be have 3 characs"],
    // validate(val) {
    //     if (!validator.isEmail(val)) {
    //         throw new Error("Please Email Address is not Valid");
    //     }

    // }
    // },    
    // type: String,
    //     required: true,
    //     minLength: [10, "Password is must be have 10 characs"],
    //     validate(val) {
    //         if (!validator.isStrongPassword(val)) {
    //             throw new Error("Please Password is must be Strong");
    //         }
    //     }
    // }
});
schema.methods.generateToken = async function () {
    const token = jwt.sign({ _id: this._id }, process.env.SECRET_KEY);
    return token;
    // console.log(this._id);
    // console.log(token);
}
// console.log(models);
schema.methods.passwordHash = async function() {
    // console.log("Data", this)
    let saltRound = 6;
    this.password = await bcrypt.hash(this.password, saltRound);
    await this.save();
}
// schema.methods.adminToken = async function (params) {
//     console.log(this);
// }
// const Admin = models.admins || model("admin", schema);

const Admin = model("admin", schema);
module.exports = Admin;
// db.mycollection.drop();
// export default Admin;