const Admin = require("../Model/admin");
const bcrypt = require("bcrypt");
const { default: Sliders } = require("../Model/Sliders");
const { default: Profile } = require("../Model/Profile");
const { default: sermonModel } = require("../Model/Sermon.Model");
const { default: News } = require("../Model/news");
const { default: donateModel } = require("../Model/donate");
const { default: Event } = require("../Model/event");
const { default: Products } = require("../Model/product");
// const { default: Reviews } = require("../Model/extra");
const fs = require('fs');
const path = require("path");
const { default: Blogs } = require("../Model/Blogs");
const { default: Minitries } = require("../Model/minitries");
const { default: Carasouel } = require("../Model/Caralsouel");
const { default: Gallries } = require("../Model/galleries");
const Registers = require("../Model/register");
const nodemailer = require("nodemailer");

// const bcrypt = require("bcrypt");
// const { default: Blogs } = require("../Model/Blogs");



// import Admin from "../Model/admin";
// import bcrypt from 'bcrypt';

// import Admin from "../Model/admin";
// const multer = require("multer");
// import multer from "multer";

// const upload = multer({ dest: "./uploads" })

let filePath = path.join(__dirname, '../../clind/public/images');
const admin = async (req, res) => {
    try {
        // console.log(req.body);
        // console.log(req.error);
        const { email, password } = req.body;
        const user = await Admin.findOne({ email })
        // console.log(user)
        if (!user) {
            // return res.status(401).json({ message: "Invalid Creadentails" });
            res.status(401).json({ message: "Invalid Creadentails" });
        } else {
            let isPassword = await bcrypt.compare(password, user.password)
            // console.log(isPassword)
            if (!isPassword) {
                res.status(401).json({ message: "Invalid Creadentails" });
            } else {
                let token = await user.generateToken();
                res.status(201).json({ msg: "Login Sucessfully", token, userId: user._id })
                // console.log(token)
            }
        }
        // console.log(email,password)
        // const realData = await  Admin.create(data);
        // const realData = await  Admin.create({email, password});
        // await realData.passwordHash();
        // let pas  =realData.passwordHash();
        //  generateToken()
        // res.status(201).json({ message: "Login SucessFully"});
        // console.log(realData)

        // const user = await Admin.findOne({ email });
        // const user = await Admin.findOne({ email });
        // const token = await user?.generateToken();
        // console.log(token);
        // if (!user) {
        //     return res.status(401).json({ message: "Invalid Creadentails" });
        // }
        // if (user?.email === email) {
        // if (user.email === email) {
        //     const token = await user.generateToken();
        //     const isValidate = await bcrypt.compare(password, user.password);
        //     if (isValidate) {
        //         return res.status(201).json({ message: "Login SucessFully", token });
        //     }
        //     return res.status(401).json({ message: "Invalid Creadentails Details" });
        // }
        // res.status(401).json({ message: "Invalid Creadentails Details" });
        // else{
        // }
        // const realData = await  Admin.create(data);
        // await realData.passwordHash();
        // res.status(201).json({message: "Login SucessFully"});
        // let password =  await realData.passwordHash();
        // console.log(password);
        // let hashPassword = await realData.passwordHash();
        // console.log(hashPassword);
    } catch (err) {
        console.log(err);
        // res.status(401).json({ message: err.errors });
        res.status(401).json({ message: err });
        // res.status(401).send(err.errors);
        // console.log("The Err " + err);
    }
    // res.send('Hello World');
}


const login = async (req, res) => {
    try {
        // console.log("Body", req.body)
        // console.log("Body", req.json())
        const { email, password } = req.body;
        const user = await Registers.findOne({ email })
        console.log(user)
        if (!user) {
            return res.status(401).json({ msg: "Invalid Creadentails Details" });
        } else {
            // let isPassword = await bcrypt.compare(password, user.password);
            let isPassword = await bcrypt.compare(password, user.password);
            // console.log(isPassword);
            if (isPassword) {
                res.status(401).json({ msg: "Login is Sucessfully" });
            }
        }
        // console.log(password)
        // bcrypt.genSalt()
        // console.log(hashPassword)
        // Registers.create()
        //    const { title, short_title, status, description } = req.body;
        // const data = await Registers.create({user, email, password});
        // res.status(201).json({ msg: "Registration Account is Sucessfully" });
    } catch (err) {
        console.log("The Err", err);
        res.status(401).json({ msg: err });
    }
}


const register = async (req, res) => {
    try {
        // console.log(req.body)
        const { name, email, password } = req.body;
        const useExist = Registers.findOne({email});
        if(useExist){
            return res.status(401).json({msg: "User Alereay Exists"});
        }
        const testAccount = await nodemailer.createTestAccount();
        const transporter = nodemailer.createTransport({
            host: 'smtp.ethereal.email',
            port: 587,
            auth: {
                user: 'gilbert.mcclure19@ethereal.email',
                pass: '61G96exj1MQCJy6k93'
            }
        });

        // testAccount.
        // Create a transporter using the test account
        // const transporter = nodemailer.createTransport({
        //     host: 'smtp.ethereal.email',
        //     port: 587,
        //     auth: {
        //         user: 'dawson.dach@ethereal.email',
        //         pass: '1YEtu3X3epWdbwYv2k'
        //     }
        // });
        let message = {
            from: 'gilbert.mcclure19@ethereal.email',
            to: 'info@ethereal.email',
            subject: 'Nodemailer is unicode friendly Subject ✔',
            text: 'Hello to myself! My name is Cirneliis',
            html: '<p><b>Hello</b> to myself!</p>'
        };
        transporter.sendMail(message, (err, info) => {
            if (err) {
                console.log('Error occurred. ' + err.message);
                return process.exit(1);
            }
            console.log('Message sent: %s', info.messageId);
            // Preview only available when sending through an Ethereal account
            console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
        });
        // const msg = transporter.sendMail({
        //     to: "",
        //     subject: "",
        //     messageId: ""
        // })
        // console.log(msg)
        // console.log(transporter)

        // const transporter = nodemailer.createTransport({
        //     host: testAccount.smtp.host,
        //     port: testAccount.smtp.port,
        //     secure: testAccount.smtp.secure,
        //     auth: {
        //         user: testAccount.user,
        //         pass: testAccount.pass,
        //     },
        // });
        // console.log(transporter)
        // const hashPassword = await bcrypt.hash(password,6);
        // const data = await Registers.create({user:name, email, password:hashPassword});
        const data = await Registers.create({ user: name, email, password });
        console.log(data)

        // console.log(password)
        // bcrypt.genSalt()
        // console.log(hashPassword)
        // Registers.create()
        //    const { title, short_title, status, description } = req.body;
        // const data = await Registers.create({user, email, password});
        res.status(201).json({ msg: "Registration Account is Sucessfully" });
    } catch (err) {
        console.log(err);
        res.status(401).json({ msg: err });
    }
}

const slider = async (req, res) => {
    try {
        // if (!req.file && !req.body) {
        //     return res.status(400).send('No file uploaded.');
        // }
        // if (!req.body) {
        //     return res.status(400).send('Please data is required.');
        // }
        // console.log(req.file);
        // console.log(req.body);
        const { title, short_title, status, description } = req.body;
        // if(title || short_title || status || description){
        //     return res.status(401).json({msg: "Please data is required"});
        // }
        // const { path, originalname, filename } = req.file;
        // console.log(req.file.);
        const data = await Sliders.create({ title, short_title, status, file: req.file?.filename, description });
        // console.log(data);
        // console.log(req.file.path);
        // const data  =await Sliders.create(req.body);
        // const data = await Sliders.create({ title, type, status, file: path, description });
        // console.log(data);
        // Slder
        // if (!req.body) {
        // res.status(201).json({ msg: "Error"});
        // }
        // const data = await Sliders.create(req.body);
        // console.log(data);
        // await Sliders.create(req.body);
        res.status(201).json({ msg: "Slider is Add Sucessfully" });
    } catch (err) {
        console.log(err);
        // return res.status(401).json({ msg: err });
        res.status(401).json({ msg: err });
        // return res.status(401).json({ msg: err.errors.message });
    }
}
const sliders = async (req, res) => {
    try {
        const data = await Sliders.find();
        // const data = await  Sliders.find({}, {_id:0});
        // const data = await  Sliders.find().select({_id:0});
        // const data = await  Sliders.find().selected({_id:0});
        res.status(200).json({ msg: data });
    } catch (err) {
        res.status(400).json({ msg: err });
    }
}
const sliderRemove = async (req, res) => {
    try {
        const { id } = req.params;
        const userData = await Sliders.findById({ _id: id });
        await Sliders.deleteOne({ _id: id });
        let filePath = path.join(__dirname, `../../clind/public/images/${userData.file}`);
        fs.unlink(filePath, (err) => {
            // console.log(err);
            if (err) return err;
        })
        res.status(200).json({ msg: "Slider is Delete Sucessfully" });
    } catch (err) {
        console.log(err);
        res.status(400).json({ msg: "Slider is Not Delete Sucessfully" });

    }
}
const sliderUpdate = async (req, res) => {
    try {
        // console.log(req.body);
        // const bodyData = req.body;
        // console.log(req.file);
        const { title, short_title, status, description } = req.body;
        // console.log(update);
        const { id, fileName } = req.params;
        // console.log(id, fileName);
        // const { filename } = req.file;
        // console.log(fileName)
        let filePath = path.join(__dirname, `../../clind/public/images/${fileName}`);
        if (req.file != null) {
            fs.unlink(`${filePath}`, (err) => {
                // console.log(err);
                if (err) return err;
            })
        }



        // fs.unlink(filePath, (err) => {
        //     // console.log(err);
        //     if (err) return err;
        // })
        // console.log(filename, originalname);
        // console.log(bodyData);
        // console.log(req.file);
        // const data  = await Sliders.updateOne({ _id: id }, bodyData);
        // await Sliders.updateOne({ _id: id }, {title, short_title, status, file:filename, description, updatedAt: update});
        let data = await Sliders.updateOne({ _id: id }, { title, short_title, status, file: req.file?.filename, description });
        // console.log(data);
        // const data  = await Sliders.updateOne({ _id: id }, {title, });
        res.status(201).json({ msg: "Slider Update is Sucessfully" });
        // const data = await Sliders.deleteOne(req.body);
        //  await Sliders.updateOne({_id:id}, bodyData);
        // console.log(data);
    } catch (err) {
        res.status(401).json({ msg: err });
    }
}
const profile = async (req, res, next) => {
    try {
        // console.log(req.body);
        // if (!req.body) {
        //     res.status(401).json({ msg: "Body Data Plz requied" });
        // }
        // console.log(req.file);
        // if (!req.file) {
        //     return res.status(401).json({ msg: "File is not Upload Plz requied" });
        // }
        // console.log(req.body);
        // console.log(req?.file);
        // const { filename, originalname } = req.file ?? "undefined";
        // const { filename, originalname } = req.file ?? null;
        // const { filename, originalname } = req?.file ;
        // console.log(filename);
        // req.file.filename = "";
        // console.log(req.file?.filename);
        const { name, title, link, phone, email, description, education, join, overview } = req.body;
        // const data = await Profile.create({ name, title, link, phone, email, description, profile: req.file?.filename, join, education, overview });
        // data.page = data.page + 1;
        // const userExit = Profile.findOne({email:email})
        const userExit = await Profile.findOne({ email })
        // console.log('User', userExit)
        if (userExit) {
            return res.status(401).json({ msg: "Please Provide Email Address Unique Because User Aleary Exist" })
        }
        let data = await Profile.create({ name, title, link, phone, email, description, profile: req.file?.filename, join, education, overview });
        res.status(201).json({ msg: "Profile is Add Sucessfully" });
        console.log(data)
        // await Profile.create(req.body);
        // Profile(req.body)
        // data.page = 0;
        // data.page = data.page+1;
        // data.page += 1;
        // data.save();
        // data.page = +1;
        // await Profile.create({ name });
        // console.log(data);
        // console.log(data.page);
        // data.increment();
    } catch (err) {
        console.log("ThE", err)
        // console.log(err.errors.phone.message)
        // console.log("The Err Valid Contoller Page ", err);
        res.status(401).json({ msg: err.errors?.phone.message });
        // res.status(401).json({ msg: err.errors });
        // next(err);
        // next(err.errors.phone.message)
        // return res.status(401).json({ msg: err });
        // return res.status(401).json({ msg: err.errors.message });
    }
}
const getProfile = async (req, res) => {
    try {
        // console.log(req.params);
        // console.log(req.query);
        const { page, limit } = req.params;
        // console.log("Pages :" + page, limit)
        // const skip = page - 1 * limit;
        const skip = (page - 1) * limit;
        // console.log(skip);
        // const { limit, page } = req.query;
        // console.log(limit);
        // console.log(page);

        // console.log(count);
        // const data  = await Profile.find();
        // const data  = await Profile.find().select({_id: 0});
        // const data  = await Profile.find({}, {_id: 0}));
        // const data = await Profile.find().skip(page).limit(limit);
        const data = await Profile.find().skip(skip).limit(limit);
        // console.log(data);
        // const totalItems = await Profile.countDocuments({}); // Get total count for metadata
        const totalItems = await Profile.countDocuments(); // Get total count for metadata
        // console.log(totalItems);
        // console.log(totalItems/limit);
        // console.log(Math.ceil(totalItems / limit));
        // console.log(Math.floor(totalItems / limit));
        // console.log(Math.round(totalItems / limit));
        res.status(200).json({
            msg: data,
            curPage: page,
            totalPages: Math.ceil(totalItems / limit),
            totalItems
        });
    } catch (err) {
        res.status(400).json({ msg: err });
        // console.log(err);
        // return res.status(401).json({ msg: err });
        // return res.status(401).json({ msg: err.errors.message });
    }
}
const deleteProfile = async (req, res) => {
    try {
        const { id } = req.params;
        let userData = await Profile.findById({ _id: id });
        let filePath = path.join(__dirname, `../../clind/public/images/${userData.profile}`);
        fs.unlink(filePath, (err) => !err ? null : err);
        await Profile.deleteOne({ _id: id });
        res.status(200).json({ msg: "Delete Profile is Sucessfully" });
    } catch (err) {
        // console.log(err);
        res.status(400).json({ msg: err });
        // return res.status(401).json({ msg: err });
        // return res.status(401).json({ msg: err.errors.message });
    }
}
const profileUpdate = async (req, res) => {
    try {
        const { id, fileName } = req.params;
        // console.log(req.body);
        let oldName = path.join(__dirname, "../../clind/public/images/" + fileName);
        // console.log(fileName);
        // console.log(req.file);
        // console.log(oldName);
        // fs.unlink(`${oldName}${fileName}`, (err)=>{
        if (req.file != null) {
            fs.unlink(`${oldName}`, (err) => {
                // console.log(err);
                if (err) return err;
            })
        }

        // console.log(req.file?c.filename);
        // console.log(id);
        // const bodyData = req.body;
        const { name, title, link, email, phone, description, education, join, overview } = req.body;
        // const { filename } = req.file
        // console.log(filename);
        // console.log(bodyData);
        // console.log(id);                          
        // console.log(req.file);
        // await Profile.updateOne({ _id: id }, bodyData);
        const data = await Profile.updateOne({ _id: id }, { name, title, link, email, phone, description, education, join, overview, profile: req.file?.filename });
        // console.log(data);
        res.status(201).json({ msg: "Profile Update is Sucessfully" });
    } catch (err) {
        res.status(401).json({ msg: err });
    }
}
const sermon = async (req, res) => {
    try {
        // console.log(req.body);
        // console.log(req.files);
        // console.log(req.files.sermonImg[0]);
        // console.log(req.files.audioFile[0]);
        // console.log(req.files.videoFile[0]);
        const { name, update, author, description, topic, book, series } = req.body;
        const { sermonImg, audioFile, videoFile } = req.files;
        const data = await sermonModel.create({ name, update, author, topic, book, series, image: sermonImg?.[0].filename, description, audiofile: audioFile?.[0].filename, videofile: videoFile?.[0].filename });
        // console.log(data);
        res.status(201).json({ msg: "Sermon is Add Sucessfully" });
        // console.log(data);
        // console.log(req.body);
        // const doc = await sermonModel.findById(id);
        // const doc = await sermonModel.findById(1);
        // doc.increment();
        // await doc.save();
        // console.log(doc);
        // console.log(data);
        // res.status(201).json({ msg: "Sermon is Add Sucessfully" });
    } catch (err) {
        console.log("The Err" + err);
        res.status(401).json({ msg: err });
        // return res.status(401).json({ msg: err });
        // return res.status(401).json({ msg: err.errors.message });
    }
}

const getSermon = async (req, res) => {
    try {
        const { limit, page } = req.params;
        // console.log(page * limit);
        // console.log((page-1) * limit);
        const skip = (page - 1) * limit;
        // console.log(skip);
        // const data = await sermonModel.find();
        // const data = await sermonModel.find().limit(limit).skip(page);
        const data = await sermonModel.find().limit(limit).skip(skip);
        const totalItems = await sermonModel.countDocuments();
        // console.log(totalItems);
        // let totalPages = Math.round(limit / totalItems);
        // let totalPages =  Math.ceil(limit/totalItems);
        // let totalPages = Math.ceil(totalItems / limit);
        let totalPages = Math.round(totalItems / limit);
        // console.log(totalPages);
        // console.log(curPage);
        // console.log(Math.round(limit/totalItems)); 
        // console.log(Math.floor(limit/totalItems)); 
        // console.log(Math.ceil(limit/totalItems)); 
        // toatalPages: Math.round(limit / totalItems),
        res.status(200).json({
            msg: data,
            curPage: page,
            // toatalPages: Math.round(limit / totalItems),
            totalPages: Math.round(totalItems / limit),
            totalItems,
        });
    } catch (err) {
        res.status(400).json({ msg: err });
        // console.log(err);
        // return res.status(401).json({ msg: err });
        // return res.status(401).json({ msg: err.errors.message });
    }
}
const deleteSermon = async (req, res) => {
    try {
        const { id } = req.params;
        let userData = await sermonModel.findOne({ _id: id });
        let filePath = path.join(__dirname, '../../clind/public/images')
        fs.unlink(`${filePath}/${userData.image}`, (err) => {
            if (err) return err;
        });
        fs.unlink(`${filePath}/${userData.audiofile}`, (err) => {
            if (err) return err;
        });
        // fs.unlink(`${filePath}/${userData.videofile}`, (err) => {
        //     if (err) return err;
        // });
        await sermonModel.deleteOne({ _id: id });
        res.status(200).json({ msg: "Delete Sermon is Sucessfully" });
    } catch (err) {
        res.status(400).json({ msg: err });
    }
}
const sermonUpdate = async (req, res) => {
    try {
        const { name, update, author, description, series, topic, book } = req.body;
        const { id, fileName, file } = req.params;
        // let item = fileName;
        // console.log(req.params);
        // console.log(item[0]);
        // console.log(...fileName);
        // console.log(req.body);
        // console.log(req.files);
        const { sermonImg, audioFile, videoFile } = req.files;
        let filePath = path.join(__dirname, '../../clind/public/images/');
        // console.log(filePath);
        // console.log(req.files);
        // fs.unlink(`${filePath}/${fileName.image}`, (err) => {
        if (req.files.sermonImg != null) {
            fs.unlink(`${filePath}/${fileName}`, (err) => {
                console.log(err);
                if (err) return err;
            });
        }

        fs.unlink(`${filePath}/${file}`, (err) => {
            console.log(err);
            if (err) return err;
        });
        // fs.unlink(`${filePath}/${userData.audiofile}`, (err) => {
        //     if (err) return err;
        // });
        // fs.unlink(`${filePath}/${userData.videofile}`, (err) => {
        //     if (err) return err;
        // });
        // console.log(sermonImg);
        // console.log(audioFile);
        // console.log(videoFile);
        // await sermonModel.updateOne({ _id: id }, bodyData);
        const data = await sermonModel.updateOne({ _id: id }, { name, update, author, description, series, topic, book, image: sermonImg?.[0].filename, audiofile: audioFile?.[0].filename, videofile: videoFile?.[0].filename });
        // console.log(data);
        res.status(201).json({ msg: "Sermon Update is Sucessfully" });
    } catch (err) {
        res.status(401).json({ msg: err });
    }
}
const sermonComment = async (req, res) => {
    try {
        // console.log(req.body);
        const { id } = req.params;
        // console.log(id);
        // const user = sermonModel({comments: req.body});
        // const user = sermonModel();
        const user = await sermonModel.findById({ _id: id });
        // user.comments = user.comments.concat({comment, } )
        // user.comments = user.comments.concat(req.body);
        user.comments = user.comments.concat(req.body);
        // user.collection.insertOne({
        //     comment: "good",
        //     name: "canno",
        //     email: "canno@gmail.com",
        //     websit: "www.canno.com",
        // })
        // console.log(user);
        user.save();
        // console.log(user.collection.collectionName);
        // console.log(user.collection.createIndex());
        // console.log(user.collection.insertOne({}));
        // console.log(user.comments);
        // user.messageComment(id, req.body);
        // const user = await sermonModel.find({_id:id});
        // console.log(user);
        // const user = await sermonModel(req.body);
        // const user = await sermonModel();
        // user.author = "Mount Olives TV"
        // user.save();
        // console.log(user);
        // console.log(user);
        // console.log(user.cc);
        // const user = sermonModel.create({_id:id});
        // const user = sermonModel({_id: id});
        // user.save();
        // console.log(id);
        // console.log(user);
        // console.log(user.messageComment());

        // console.log(user.messageComment());
        // user.messageComment()
        // const user = await sermonModel(req.body);
        // user.save();
        // let com = user.messageComment();
        // console.log(com);
        // console.log(user);
        // console.log(user.messageComment());

        // let namePost = name.charAt(0).toUpperCase(); 
        // let namePost = name.charAt(0).toUpperCase(); 
        // let namePost = name.charAt(0).toUpperCase(); 
        // console.log(namePost);
        // const data = await sermonModel(req.body);
        // const data = await sermonModel.findById();
        // const data = await sermonModel.find({$where: name});
        // const data = await sermonModel.find({$where: function(){
        //     console.log(this.name);
        //      return this.name == "9b53e667f30cd329dca1ec9e6a83e994";
        //     //  return this.name == name;
        // }});
        // console.log(data);
        // data.where(name);
        // const data = await sermonModel.find({name });
        // const data = await sermonModel.find({name:name});
        // const data = await sermonModel.findOne({name:name});
        // const data = await sermonModel.$where({name:name});
        // const data = await sermonModel.$where({name:name});
        // data.messageComment();
        // console.log(data);
        // await comModel.create(req.body);
        res.status(201).json({ msg: "Sermon is Comment Add Sucessfully" });
    } catch (err) {
        res.status(401).json({ msg: err });
    }
}
const sermonViews = async (req, res) => {
    try {
        let { id } = req.params;
        let { view } = req.body
        // console.log(req.body);
        console.log(id);
        let data = await sermonModel.findById({ _id: id });
        data.views = view;
        data.save();
        // console.log(data);
        // console.log(data.comment());

        // let data = await sermonModel.find({_: id});
        res.status(201).send("Reviews Add")

    } catch (error) {
        console.log("Err " + error);
    }
}
// const sermonGetComm = async (req, res) => {
//     try {
//     const data = await sermonModel.find();
//     const totalCom = await comModel.length;
//     const totalComs = await comModel.countDocuments();
//     console.log(totalCom);
//     console.log(totalComs);
//         res.status(201).json({ msg: data, comments: totalCom });
//     } catch (err) {
//         res.status(401).json({ msg: err });
//     }
// }
const news = async (req, res) => {
    try {
        console.log(req.body);
        // console.log(req.file);
        const { name, update, author, view, comment, description } = req.body;
        // const { filename } = req.file;
        await News.create({ name, update, author, description, image: req.file?.filename });
        // console.log(data);
        // await News.create(req.body);
        // console.log(data);
        res.status(201).json({ msg: "News is Add Sucessfully" });
    } catch (err) {
        console.log(err);
        res.status(401).json({ msg: err });
    }
}
const getNews = async (req, res) => {
    try {
        const { page, limit } = req.params;
        // console.log("Pages News", page, limit);
        // let skip = pa

        // console.log(limit)
        const skip = (page - 1) * limit;
        // const skip = page - 1 * limit;
        // const skip = page - 1;
        // const skip = page - 6;
        console.log("Skip", skip)
        // const data = await News.find().skip(1);
        // const data = await News.find().skip(page).limit(limit);
        const data = await News.find().skip(skip).limit(limit);
        // const data = await News.find();

        let items = await News.countDocuments();
        // console.log(data)
        // const totalPage = Math.floor(limit/items)
        let totalPages = Math.round(items / limit);
        // ceil
        // console.log("TOtal PAges", totalPages)

        console.log(items);
        // console.log(totalPages);
        res.status(200).json({
            msg: data,
            curPage: page,
            totalPages: totalPages,
            // totalItems: items
            // totalItems: limit
            totalItems: items
        });
        // console.log(data);
    } catch (err) {
        res.status(401).json({ msg: err });
    }
}

const deleteNews = async (req, res) => {
    try {
        const { id } = req.params;
        // console.log(id);
        let newData = await News.findById({ _id: id });
        let filePath = path.join(__dirname, '../../clind/public/images/');
        fs.unlink(`${filePath}${newData.image}`, (err) => {
            console.log(err);
            if (err) return err;
        })

        await News.deleteOne({ _id: id })
        res.status(200).json({ msg: "News Delete is Sucessfully" });
        //   const data = await News.deleteOne({ _id: id });
        // console.log(data);

    } catch (err) {
        res.status(401).json({ msg: err });
        console.log("The Err " + err);

    }
}
const updateNews = async (req, res) => {
    try {
        const { id, file } = req.params;
        // console.log(file);
        const { name, update, author, view, comment, description } = req.body;
        // const { filename } = req.file;
        let filePath = path.join(__dirname, '../../clind/public/images/');
        // if (file != null) {
        if (req.file != null) {
            fs.unlink(`${filePath}/${file}`, (err) => {
                // console.log(err);
                if (err) return err;
            });
        }

        await News.updateOne({ _id: id }, { name, update, author, view, comment, description, image: req.file?.filename });
        res.status(201).json({ msg: "News Update is Suncessfully" });
    } catch (err) {
        console.log("The Err " + err);
        res.status(401).json({ msg: err });
    }
}

const blog = async (req, res) => {
    try {
        // console.log(req.body);
        // console.log(req.file);
        const { name, update, author, description } = req.body;
        const { filename } = req.file;
        const data = await Blogs.create({ name, update, author, description, image: filename });
        // console.log(data);
        // await News.create(req.body);
        res.status(201).json({ msg: "Blog is Add Sucessfully" });
    } catch (err) {
        console.log(err);
        res.status(401).json({ msg: err });
    }
}
const getBlog = async (req, res) => {
    try {
        // console.log(req.body);
        // console.log(req.file);
        const { page, limit } = req.params;
        const data = await Blogs.find().skip(page).limit(limit);
        let totalBlog = Blogs.countDocuments()
        // console.log(data);
        // console.log(totalBlog);
        // await News.create(req.body);
        res.status(200).json({ msg: data });
    } catch (err) {
        console.log(err);
        res.status(400).json({ msg: err });
    }
}
const updateBlog = async (req, res) => {
    try {
        let { name, description, author, update } = req.body
        let { filename } = req.file
        // console.log(filename);
        const { id, fileName } = req.params;
        // const data = await Blogs.updateOne({_id:id}, req.body)
        let data = await Blogs.updateOne({ _id: id }, { name, author, update, description, image: filename })
        let filePath = path.join(__dirname, '../../clind/public/images/');
        fs.unlink(`${filePath}${fileName}`, (err) => {
            console.log(err);
            if (err) return err
        })
        // console.log(data);
        // await News.create(req.body);
        res.status(201).json({ msg: "Blog is Update Sucessfully" });
    } catch (err) {
        console.log(err);
        res.status(401).json({ msg: err });
    }
}

const blogComment = async (req, res) => {
    try {
        let bodyData = req.body
        let { id } = req.params
        let data = await Blogs.findById({ _id: id })
        data.comments = bodyData;
        // console.log(data);
        res.status(201).json({ msg: "Blog is Comment Add Sucessfully" });
    } catch (err) {
        console.log(err);
        res.status(401).json({ msg: err });
    }
}


const deletBlog = async (req, res) => {
    try {
        // console.log(req.body);
        // console.log(req.file);
        const { id } = req.params;
        const user = await Blogs.findById({ _id: id });
        await Blogs.deleteOne({ _id: id });
        let filePath = path.join(__dirname, '../../clind/public/images/');
        fs.unlink(`${filePath}${user.image}`, (err) => {
            if (err) return err
            // console.log(err);
        })
        // console.log(data);
        // await News.create(req.body);
        res.status(200).json({ msg: "Blog Deleted is Sucessfully" });
    } catch (err) {
        console.log(err);
        res.status(400).json({ msg: err });
    }
}





const event = async (req, res) => {
    try {
        // console.log(req.body);
        const { name, update, author, description, week, startTime, endTime } = req.body;
        // const { filename } = req.file;
        const data = await Event.create({ name, update, author, description, image: req.file?.filename, week, startTime, endTime });
        // console.log(data);
        res.status(201).json({ msg: "Event Add is Successfully" });
    } catch (err) {
        console.log(err);
        res.status(401).json({ msg: err });
    }
}
const getEvent = async (req, res) => {
    try {
        const { page, limit } = req.params;
        console.log(page, limit);
        // const data = await Event.find({},{_id: 0});
        // const data = await Event.find().skip(page).limit(limit);
        const data = await Event.find().limit(limit);
        res.status(200).json({ msg: data });
    } catch (err) {
        res.status(400).json({ msg: err });
    }
}
const deleteEvent = async (req, res) => {
    try {
        const { id } = req.params;
        const eventData = await Event.findById({ _id: id });
        // console.log(eventData);
        let filePath = path.join(__dirname, '../../clind/public/images/');
        fs.unlink(`${filePath}${eventData.image}`, (err) => {
            console.log(err);
            if (err) return err;
        });
        await Event.deleteOne({ _id: id });
        // console.log(data);
        res.status(200).json({ msg: "Event Delete is Sucessfully" });
    } catch (err) {
        res.status(400).json({ msg: err });
    }
}
const updateEvent = async (req, res) => {
    try {
        const { id, fileName } = req.params;
        // console.log(id);
        console.log(fileName);
        // console.log(req.file);
        // console.log(req.body);
        const { name, update, author, description, week, startTime, endTime } = req.body;
        // const { filename } = req.file;
        let filePath = path.join(__dirname, '../../clind/public/images/');
        if (req.file != null) {
            fs.unlink(`${filePath}/${fileName}`, (err) => {
                console.log(err);
                if (err) return err;
            });
        }
        // console.log(filePath);

        const data = await Event.updateOne({ _id: id }, { name, update, author, description, image: req.file?.filename, week, startTime, endTime });
        // console.log(data);
        res.status(201).json({ msg: "Event Update is Suncessfully" });
    } catch (err) {
        console.log("The Err " + err);
        res.status(401).json({ msg: err });
    }
}

const minitry = async (req, res) => {
    try {
        // console.log(req.body);
        // console.log(req.file);
        // console.log('data');
        const { title, description } = req.body;
        const { filename } = req.file;
        const data = await Minitries.create({ title, description, image: filename });
        console.log(data);
        // await News.create(req.body);
        res.status(201).json({ msg: "Minitry is Add Sucessfully" });
    } catch (err) {
        console.log(err);
        res.status(401).json({ msg: err });
    }
}
const getMinitry = async (req, res) => {
    try {
        let { page, limit } = req.params
        const data = await Minitries.find();
        console.log(data);
        // await News.create(req.body);
        res.status(200).json({ msg: data });
    } catch (err) {
        console.log(err);
        res.status(400).json({ msg: err });
    }
}

const deleteMinitry = async (req, res) => {
    try {
        let { id, file } = req.params
        console.log(id);
        fs.unlink(`${filePath}/${file}`)
        const data = await Minitries.deleteOne({ _id: id });
        console.log(data);
        // await News.create(req.body);
        res.status(200).json({ msg: 'Minitrires is Delete Sucessfully' });
    } catch (err) {
        console.log(err);
        res.status(400).json({ msg: err });
    }
}
const updateMinitry = async (req, res) => {
    try {
        let { id } = req.params
        let { title, description } = req.body
        let { filename } = req.file
        const user = await Minitries.findById({ _id: id });
        const data = await Minitries.updateOne({ _id: id }, { title, description, image: filename });
        let filePath = path.join(__dirname, `../../clind/public/images/${user.image}`);
        fs.unlink(filePath, (err) => {
            if (err) return err
        })
        // console.log(data);
        // await News.create(req.body);
        res.status(200).json({ msg: 'Minitrires is Delete Sucessfully' });
    } catch (err) {
        console.log(err);
        res.status(400).json({ msg: err });
    }
}
const gallery = async (req, res) => {
    try {
        // console.log(req.body.name);
        // console.log(req.file);
        // req.files.map(val => {
        //     console.log(val.filename)
        // })
        const [file_1, file_2, file_3, file_4, file_5, file_6] = req.files
        // console.log(file_1.filename)
        // console.log(req.files);
        // const { title} = req.body;
        // const { filename } = req.file;
        const data = await Gallries.create({ title: req.body.name, img_1: file_1.filename, img_2: file_2.filename, img_3: file_3.filename, img_4: file_4?.filename, img_5: file_5?.filename, img_6: file_6?.filename });
        // console.log(data);
        // await News.create(req.body);
        res.status(201).json({ msg: "Gallery is Add Sucessfully" });
    } catch (err) {
        console.log(err);
        res.status(401).json({ msg: err });
    }
}

const galleryData = async (req, res) => {
    try {
        const data = await Gallries.find();
        // console.log(data);
        res.status(201).json({ msg: data });
    } catch (err) {
        console.log(err);
        res.status(401).json({ msg: err });
    }
}




const product = async (req, res) => {
    try {
        // console.log(req.body);
        const { title, update, status, price, quantity, description, catagory } = req.body;
        const { filename } = req.file;
        // const data = await Products.create({title, updatedAt:update, status, price, quantity, description, image:filename});
        await Products.create({ title, updatedAt: update, status, price, quantity, description, image: filename, catagory });
        // console.log(data);
        res.status(201).json({ msg: "Product Add is Successfully" });
    } catch (err) {
        res.status(401).json({ msg: err });
        console.log('The Err ' + err);
    }
}
const productGet = async (req, res) => {
    try {

        const { page, limit } = req.params;

        //    console.log(page, limit);
        // const product = Products;
        let skip = page - 1;
        let data = await Products.find().skip(skip).limit(limit);
        // console.log(data);
        let totalItems = await product.countDocuments();
        let totalPages = Math.ceil(totalItems / limit);
        // let totalItems = await data.countDocuments();
        // console.log(object);
        // console.log(page, limit, totalItems);
        // const data = await product.find().skip(page).limit(limit);
        // const data = await products.skip(page).limit(limit);
        res.status(200).json({
            msg: data,
            curPage: page,
            totalPages: totalPages,
            totalItems: totalItems
        });
    } catch (err) {
        res.status(400).json({ msg: err });
    }
}

const delProduct = async (req, res) => {
    try {
        let { id, filename } = req.params;
        await Products.deleteOne({ _id: id });
        let filePath = path.join(__dirname, '../../clind/public/images');
        fs.unlink(`${filePath}/${filename}`, (err) => {
            if (err)
                // console.log(err)
                // throw err;
                return err
        })
        res.status(200).json({ msg: "Product Delete is Successfully" });
    } catch (err) {
        res.status(401).json({ msg: err });
        console.log('The Err ' + err);
    }
}
const productUpdate = async (req, res) => {
    try {
        const { id } = req.params
        const { filename } = req.file;
        console.log(req.body);
        let userData = Products.findById({ _id: id });
        // let filePath = path.join(__dirname, '../../clind/public/images');
        fs.unlink(`${filePath}/${userData.image}`);
        const { title, update, status, price, quantity, description, catagory } = req.body;
        // let data = await Products.updateOne({_id: id}, req.body);
        let data = await Products.updateOne({ _id: id }, { title, update, status, price, quantity, description, catagory, image: filename });
        console.log(data);
        res.status(201).json({ msg: "Product Update is Successfully" });
    } catch (err) {
        res.status(401).json({ msg: err });
        console.log('The Err ' + err);
    }
}
const carasoulBox = async (req, res) => {
    try {
        const { title, description, status } = req.body;
        // const { filename } = req.file;
        // console.log(filename);
        let data = await Carasouel.create({ title, description, status, file: req.file?.filename })
        console.log(data);
        res.status(201).json({ msg: "Carasouel is Add Sucessfully" });
    } catch (err) {
        console.log("The Err" + err);
        res.status(401).json({ msg: err });
    }
}
const getCarasoul = async (req, res) => {
    try {
        let data = await Carasouel.find()
        console.log(data);
        res.status(200).json({ msg: data });
    } catch (err) {
        console.log("The Err" + err);
        res.status(400).json({ msg: err });
    }
}

const deleteCarasoul = async (req, res) => {
    try {
        let { id, file } = req.params
        let data = await Carasouel.deleteOne({ _id: id })
        console.log(data);
        fs.unlink(`filePath/${file}`, (err) => {
            if (err) return err
        })
        // console.log(data);
        res.status(200).json({ msg: 'Delte Sucessfully Carasouel' });
    } catch (err) {
        console.log("The Err" + err);
        res.status(400).json({ msg: err });
    }
}
const updateCarasoul = async (req, res) => {
    try {
        let { id } = req.params;
        let { title, status, description } = req.body;
        let { filename } = req.file;
        let user = await Carasouel.findById({ _id: id })
        fs.unlink(`filePath/${user.file}`, (err) => {
            if (err) return err
        })
        let data = await Carasouel.updateOne({ _id: id }, { title, status, description, file: filename })
        console.log(data);
        res.status(200).json({ msg: data });
    } catch (err) {
        console.log("The Err" + err);
        res.status(400).json({ msg: err });
    }
}





const review = async (req, res) => {
    try {
        let { id } = req.params;
        // console.log(req.body);
        // console.log(id);
        let data = await Products.findById({ _id: id });
        // data.reviews = req.body;
        data.reviews = data.reviews.concat(req.body);
        data.save();
        // console.log(data);
        // console.log(data.reviews);
        // console.log(req.body);
        // if (!req.body) {
        //     return res.status(401).json({ msg: "Please Fileds Required!" });
        // }
        // const data = new Reviews(req.body);
        // data.save();
        res.status(201).json({ msg: "Review Add is Successfully" });
    } catch (err) {
        console.log('The Err ' + err);
        res.status(401).json({ msg: err });
    }
}
const reviewGet = async (req, res) => {
    try {
        // const  {limit} = req.params;
        // console.log(limit);
        const data = await Reviews.find();
        // console.log(data);
        res.status(200).json({ msg: data });
    } catch (err) {
        res.status(401).json({ msg: err });
    }
}
const donate = async (req, res) => {
    try {
        // console.log(req.body);
        const data = await donateModel.create(req.body);
        console.log(data);
        res.status(201).json({ msg: "Donate Add is Successfully" });
    } catch (err) {
        res.status(401).json({ msg: err });
        console.log('The Err ' + err);
    }
}
const donateData = async (req, res) => {
    try {
        const { limit } = req.params;
        const data = await donateModel.find().limit(limit);
        // console.log(data);
        res.status(200).json({ msg: data });
    } catch (err) {
        res.status(400).json({ msg: err });
        console.log('The Err ' + err);
    }
}
// let filePath = path.join(__dirname, '../../clind/public/images');
// console.log(filePath)
module.exports = { admin, slider, sliders, sliderRemove, sliderUpdate, profile, getProfile, deleteProfile, profileUpdate, sermon, getSermon, deleteSermon, news, sermonUpdate, getNews, deleteNews, updateNews, donate, event, getEvent, deleteEvent, updateEvent, blog, product, productGet, review, reviewGet, donateData, sermonComment, sermonViews, delProduct, productUpdate, getBlog, deletBlog, updateBlog, blogComment, minitry, getMinitry, deleteMinitry, updateMinitry, carasoulBox, getCarasoul, updateCarasoul, deleteCarasoul, gallery, galleryData, register, login };