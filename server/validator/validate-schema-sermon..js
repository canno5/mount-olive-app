const yup = require("yup");
const SermonSchemea =  yup.object({
    title: yup.string().required().trim().min(3, 'Title must be at least 3 characters long').max(255, 'Title must not be more than 255 characters'),
    date: yup.date().required().min(3, 'Date must be at least 3 characters long').max(255, 'Date must not be more than 255 characters'),
    
    author: yup.number().positive().required().min(3, 'Phone must be at least 3 characters long').max(255, 'Phone must not be more than 255 characters'),

    topic: yup.string().required().trim().min(3, 'Topic Address must be at least 3 characters long').max(255, 'Topic Address must not be more than 255 characters'),

    book: yup.string().required().trim().min(3, 'Book must be at least 3 characters long').max(255, 'Book must not be more than 255 characters'),

    series: yup.string().required().trim().min(3, 'Series Address must be at least 3 characters long').max(255, 'Series Address must not be more than 255 characters'),
    description: yup.string().required().trim().min(3, 'Description must be at least 3 characters long').max(255, 'Description must not be more than 255 characters'),
    
    image: yup.object(),
    audiofile: yup.object(),
    // overview: yup.string().required().trim().min(3, 'Overview must be at least 3 characters long').max(255, 'Overview must not be more than 255 characters')
})

// export default ProfileSchemea;
module.exports = SermonSchemea;
// const user = await ProfileSchemea.validate({name:"canno"})
// console.log(user)
