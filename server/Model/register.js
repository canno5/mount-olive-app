const { Model, Schema, model, models } = require("mongoose")
const bcrypt = require("bcrypt");

const registerSchema = new Schema({
    user: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        validate(val) {
            if (!validator.isEmail(val)) {
                throw new Error("Please You Will Provide a Valid Email Address");
            }
        }


    },
    password: {
        type: String,
        required: true,
        unique: true,
        validate(val) {
            if (!validator.isStrongPassword(val)) {
                throw new Error("Please You Will Strong Password Created");
            }
        }

    }
});

registerSchema.pre("save", async function () {
    // console.log('save middleware')
    // console.log(this.password)
    this.password = await bcrypt.hash(this.password, 6);
    // this.password = bcrypt.hashSync(this.password,6);
    // console.log(this.password)
})

const Registers = model("registers", registerSchema);
module.exports = Registers