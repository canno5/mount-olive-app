// import yup from 'yup'
const yup = require("yup");
const ProfileSchemea =  yup.object({
    // name: yup.string().required().trim().min(3,"Name Please At least 3 chars").max(255, 'Name must not be more than 255 characters'), 
    name: yup.string().required().trim().min(3, 'Name must be at least 3 characters long').max(255, 'Name must not be more than 255 characters'),
    title: yup.string().required().trim().min(3, 'Title must be at least 3 characters long').max(255, 'Title must not be more than 255 characters'),
    link: yup.string().required().url().nullable().trim().min(3, 'Link must be at least 3 characters long').max(255, 'Link must not be more than 255 characters'),

    // phone: yup.number().positive().required().min(3, 'Phone must be at least 3 characters long').max(255, 'Phone must not be more than 255 characters'),
    phone: yup.string().required().trim().min(3, 'Phone must be at least 3 characters long').max(255, 'Phone must not be more than 255 characters'),

    email: yup.string().required().email("Please Provide a Valid Email Address").trim().min(3, 'Email Address must be at least 3 characters long').max(255, 'Email Address must not be more than 255 characters'),
    description: yup.string().required().trim().min(3, 'Description must be at least 3 characters long').max(255, 'Description must not be more than 255 characters'),
    education: yup.string().required().trim().min(3, 'Education must be at least 3 characters long').max(255, 'Education must not be more than 255 characters'),
    // profile: yup.string().required("Profile is Data required"),
    // profile: yup.object().required("Profile is Data required"),
    profile: yup.object(),
    join: yup.string().required().trim().min(3, 'Join must be at least 3 characters long').max(255, 'Join must not be more than 255 characters'),
    overview: yup.string().required().trim().min(3, 'Overview must be at least 3 characters long')
    // .max(255, 'Overview must not be more than 255 characters')
})

// export default ProfileSchemea;
module.exports = ProfileSchemea;
// const user = await ProfileSchemea.validate({name:"canno"})
// console.log(user)
