const express = require("express");
const route = require("../router/routes");
const connentDB = require("./db/connect");
const cors = require("cors");
const errMilleware = require("../middleware/err_middleware");
// const bodyParser = require("body-parser")
// const errMilleware = require("../middleware/err_middleware");
// const { default: errMilleware } = require("../middleware/err_middleware");
const app = express();
let port = 2000;

// app.use("api", route);
// app.use(express.urlencoded({extended:false}));
const corsOptions = {
    origin: 'http://localhost:5173',
    methods: "GET, POST, PUT, DELETE, PATCH, HEAD",
    credentials: true
};

app.use(cors()); //success
// app.use(cors(corsOptions)); //success
// app.use(bodyParser.urlencoded({extended:false}));
app.use(express.urlencoded({extended:false}));
// app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use("/api", route);
app.use(errMilleware)


// app.get((req,res)=>{
//     res.
// })

// const get = (req,res)=>{
//     console.log()
//     res.
// }
// app.use(errMilleware())
// app.use(cors()); //error

// const corOptions = {
//     method
// }
// function ge(req,res){
//     res.

// }

connentDB().then(()=>{
    app.listen(port, ()=>{  
        console.log('I am live to the port '+port);
    });
});
