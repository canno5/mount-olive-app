const express = require('express');

const control = require('../controller/controller');
const route = express.Router();


require("dotenv").config({});
const multer = require("multer");
const validateMiddle = require('../middleware/validatemidd');
const ProfileSchemea = require('../validator/validate-schema');
const SermonSchemea = require('../validator/validate-schema-sermon.');
// const { default: validateMiddle } = require('../middleware/validatemidd');
// const { default: ProfileSchemea } = require('../validator/validate-schema');
// const { default: errMilleware } = require('../middleware/err_middleware');
// const { validate } = require('../Model/admin');
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, '../clind/public/images')
    },
    filename: function (req, file, cb) {
        // cb(null, `${Date.now()}-${file.fieldname}`)
        // cb(null, `${file.originalname}`)
        cb(null, `${Date.now()}-${file.originalname}`)

    }
});
const upload = multer({ storage });

route.route('/admin').post(control.admin);
route.route('/register').post(control.register);
route.route('/login').post(control.login);

route.route('/admin/slider').post(upload.single("file"), control.slider);
route.route('/admin/sliders').get(control.sliders);
route.route('/admin/slider/remove/:id').delete(control.sliderRemove);
route.route('/admin/slider/update/:id/:fileName').put(upload.single("file"), control.sliderUpdate);

// route.route('/admin/profile').post(upload.single('profile'), control.profile);
// route.route('/admin/profile').post(validateMidd(profileSchema),  control.profile);
// route.route('/admin/profile').post(validateMidd(profileSchema), upload.single('profile'),  control.profile);
// route.route('/admin/profile').post(upload.single('profile'),  control.profile);
// route.route('/admin/profile').post(validateMidd(profileSchema), upload.single('profile'),  control.profile);
// route.route('/admin/profile').post(validateMidd(profileSchema), control.profile);

route.route('/admin/profile').post(validateMiddle(ProfileSchemea), upload.single("profile"), control.profile);

// route.route('/admin/profile').post(validateMiModel(Profile), upload.single('profile'),  control.profile);
// route.route('/admin/profile').post(validateMidd(profileSchema), upload.single('profile'),  control.profile);
route.route('/admin/profiles/:page/:limit').get(control.getProfile);
route.route('/admin/profile/remove/:id').delete(control.deleteProfile);
route.route('/admin/profile/edit/:id/:fileName').patch(upload.single('profile'), control.profileUpdate);

// route.route('/admin/sermon').post(upload.fields([{name:"sermonImg"}, {name: "audioFile"}, {name: "videoFile"}]), control.sermon);
route.route('/admin/sermon').post(validateMiddle(SermonSchemea), upload.fields([{name:"sermonImg"}, {name: "audioFile"}, {name: "videoFile"}]), control.sermon);
route.route('/admin/sermons/:page/:limit').get(control.getSermon);
route.route('/admin/sermon/remove/:id').delete(control.deleteSermon);
route.route('/admin/sermon/edit/:id/:fileName/:file').patch(upload.fields([{name:"sermonImg"}, {name: "audioFile"}, {name: "videoFile"}]), control.sermonUpdate);
route.route('/admin/sermon/comment/:id').post(control.sermonComment);
route.route('/admin/sermon/view/:id').post(control.sermonViews);

route.route('/admin/news').post(upload.single('newsImg'), control.news);
route.route('/admin/news/:page/:limit').get(control.getNews);

route.route('/admin/news/remove/:id').delete(control.deleteNews);
route.route('/admin/news/edit/:id/:file').put(upload.single('newsImg'), control.updateNews);

route.route('/admin/event').post(upload.single("eventImg"), control.event);
route.route('/admin/event/:page/:limit').get(control.getEvent);
route.route('/admin/event/remove/:id').delete(control.deleteEvent);
route.route('/admin/event/edit/:id/:fileName').patch(upload.single("eventImg"), control.updateEvent);

route.route('/admin/ministry').post(upload.single("miniImg"), control.minitry);
route.route('/admin/:page/:limit/ministry').get(control.getMinitry);
route.route('/admin/:id/:file/ministry').delete(control.deleteMinitry);

route.route('/admin/blog').post(upload.single('blogImg'), control.blog);
route.route('/admin/blog/:page/:limit').get(control.getBlog);
route.route('/admin/blog/remove/:id').delete(control.deletBlog);
route.route('/admin/blog/remove/:id').delete(control.deletBlog);
route.route('/admin/blog/comment/:id').post(control.blogComment);

route.route('/admin/carasouel').post(upload.single('file'), control.carasoulBox);
route.route('/admin/carasouels').get(control.getCarasoul);
route.route('/admin/carasouel/remove/:id').delete(control.deleteCarasoul);
route.route('/admin/carasouel/edit/:id').patch(upload.single('file'), control.updateCarasoul);


// route.route('/admin/carasouel').post(upload.single('gallery-file'), control.carasoulBox);
route.route('/admin/gallery').post(upload.array('photos',6), control.gallery);
route.route('/admin/gallerys/photos/:page/:limit').get(control.galleryData);
// route.route('/admin/gallery').post(upload.fields([{name: "file_1"}, {name: "file_2"}, {name: "file_3"}, {name: "file_4"}, {name: "file_5"}, {name: "file_6"}]), control.gallery);
// route.route('/admin/carasouel').post(upload.fields(""), control.gallery);




route.route('/admin/product').post(upload.single("productImg"), control.product);
route.route('/admin/product/:page/:limit').get(control.productGet);

route.route('/admin/product/remove/:id/:filename').delete(control.delProduct);
route.route('/admin/product/edit/:id/:filename').patch(upload.single("image"), control.productUpdate);

route.route('/donate').post(control.donate);
route.route('/donate/:limit').get(control.donateData);
route.route('/product/review/:id').post(control.review);
route.route('/product/reviews').get(control.reviewGet);

// route.route('/register').post((req,res)=>{
//     res.send("Hello World Page");
// });


// route.get('/', (req,res)=>{
//     res.send("Hello World");
// });

module.exports = route;