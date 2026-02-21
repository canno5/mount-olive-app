const mongoose = require('mongoose');
// const mongoose = require("mongoose")

async function connentDB(){
    const conn = await mongoose.connect('mongodb://localhost:27017/mountOliveData');   
    if(!conn){
        console.log('Connetion Failed');
    }
    console.log('Conntection');
    return conn;
}
// npm install -g <package-name>
// npm install --save <package-name>
module.exports = connentDB; 