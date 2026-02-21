
const errMilleware = (err, req, res, next)=>{
    console.log("Err", err)
    const status = err.status || 500
    const message = err.message || "Error"
    const extraDetail = err.extraDetail || "Error Backend"
    // console.log(err[0][0])
    // console.log(err[0].message)
    // res.status(status).json({msg: extraDetail, extraDetail});
    res.status(status).json({msg: extraDetail, message});
    next();
    // res.status(500).send(err)
    // const status = 422 || 500
    // const message = "Please Fill out input fileds"
    // const extraDetail =  err.message;
    // const obj  = {message, extraDetail}
    // console.log(err[0].message)
    // res.status(status).json({err:obj})
    // res.status(status).send(obj)
    // res.status(status).send(err)
    // console.log(req)
}
module.exports = errMilleware