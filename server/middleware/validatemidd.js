

// import yup from 'yup'
const validateMiddle = (schema) => async (req, res, next) => {
    try {
        console.log("BOdy", req.body)
        const parsedUser = await schema.validate(req.body);
        // req.body = parsedUser
        console.log("Parse", parsedUser)
        next();

        // const parsedUser = await schema.validate(
        //     {
        //         name: 'jimmy',
        //         title: 'title',
        //         link: "link",
        //         phone: "link",
        //         email: "canno@gmail.c",
        //         description: "link",
        //         education: "link",
        //         profile: "profil",
        //         join: "join",
        //         overview:"overview"
        //     }
        // );
    } catch (error) {
        console.log("The Err Bakend", error)
        const status = 422;
        const message = "Please Fill Out the Input Fields Properly";
        const extraDetail = error.message;
        // res.status(401).json({msg: error.message});
        // return res.status(401).json({msg: error.message});
        // console.log(error)
        const errObj = {
            status,
            message,
            extraDetail
        }
        // console.log("The ", error)
        // console.log(error.message)
        // next(error.message);
        next(errObj);
        // res.status(401).json({msg: error.message});
    }
}
module.exports = validateMiddle
// export default validateMiddle