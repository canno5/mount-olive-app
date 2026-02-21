
import React, { Fragment, useEffect, useState } from 'react'
import { LoadingBox } from '../../component/LoadingBox'
import { useLoading } from '../../hook/useLoading'
import { MdDelete, MdFileOpen } from "react-icons/md";
import { MdEdit } from "react-icons/md";
import { BsNutFill, BsThreeDotsVertical } from "react-icons/bs";
import { IoIosSearch } from 'react-icons/io'
import { Heading } from '../../component/header/DashHead';
import { AdminHeader } from '../../component/header/AdminHeader';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { addBlogServer, addNewsServer, addProfile, addSermon, event, gallery, getEvent, getNews, getProduct, getSermons, ministry, product, updateBlog, updateEvent, updateNews, updateProfile, updateSermon } from '../../api/serverapi';
import { useActionState } from 'react';
import { useBlogs } from '../../hook/useBlog';
import { useProfile } from '../../hook/useProfile';
import { useSermons } from '../../hook/useSermons';
import { useEvents } from '../../hook/useEvents';
import { useNews } from '../../hook/useNews';
import { useFetch } from '../../hook/ProductData';
import { FaCheck } from "react-icons/fa6";
import { RxCross2 } from "react-icons/rx";
import { CiWarning } from "react-icons/ci";

export const AddProfile = () => {
    const [btnTitle, setBtnTitle] = useState("");
    // let profiles = useProfile();
    // let {profile} = useProfile();
    let { profile } = useProfile(1, 6);
    // console.log("Pr",profile)
    const { sermons } = useSermons();
    let blogs = useBlogs();
    let events = useEvents();
    let { news } = useNews(1, 50);
    const products = useFetch();
    // const [] = useActionState()
    const [status, setStatus] = useState("")
    // const [msg, setMsg] = useState(true);
    const [msg, setMsg] = useState("");
    const [loadings, setLogings] = useState(false);
    // const [title_msg, setTitleMsg] = useState()
    // const [showMsg, setShowMsg] = useState(false);
    // const [showModalBox, setShowModalBox] = useState(false);
    let defVal = {
        name: "", title: "", link: "", phone: "",
        email: "", education: "", profile: null, description: "", join: "", overview: ""
    }
    let defValTwo = {
        name: "", update: "", author: "", image: "", description: "", audiofile: "", videofile: "", topic: "", book: "", series: ""
    }
    let defProduct = {
        name: "", status: "", image: "", quantity: "",
        price: "", description: "", catagory: ""
    }
    const defMinitries = {
        title: "", short_desc: "", logn_desc: "", file_one: "", file_two: ""
    }
    const galeryDef = {
        // title: "",  file: ""
        name: "", image: "", img_2: "", img_3: "", img_4: "", img_5: null, img_6: null
    }
    const [obj, setObj] = useState(defVal);
    const [objTwo, setObjTwo] = useState(defValTwo);
    const [galObj, setGalObj] = useState(galeryDef);

    const [productInput, setProductInput] = useState(defProduct);
    // console.log(productInput);
    const [mintInput, setMintInput] = useState(defMinitries);
    const [profileObj, setProfileObj] = useState({});
    const [sermonObj, setSermonObj] = useState({});
    const [newsObj, setNewsObj] = useState({});
    const [blogObj, setBlogObj] = useState({});
    const [eventObj, setEventObj] = useState({});
    const [productObj, setProductObj] = useState({});
    const loading = useLoading();
    const navigate = useNavigate();
    const { id } = useParams();
    const { pathname } = useLocation();
    const filterSermons = sermons.filter(val => val._id === id);
    const filterNews = news?.filter(val => val._id === id);
    const filterEvents = events.filter(val => val._id === id);
    const InputEvent = (e) => {
        const { value, name, files } = e.target;
        // console.log(e)
        if (pathname === "/admin/gallries/add") {
            setGalObj({ ...galObj, [name]: value })
            if (name == "image") {
                setGalObj({ ...galObj, image: files[0], img_2: files[1], img_3: files[2], img_4: files[3], img_5: files[4], img_6: files[5] })
            }
        }
        if (pathname === "/admin/profile/add" || pathname === '/admin/profile/edit/' + id) {
            setObj({ ...obj, [name]: value });
            if (name === "profile") {
                setObj({ ...obj, profile: files[0] });
            }
            // && two condition true
            // || one condition true
        } else if (pathname === "/admin/sermon/add" || pathname === "/admin/sermon/edit/" + id || pathname === "/admin/news/add" || pathname === "/admin/blog/add" || pathname === "/admin/blog/edit/" + id || pathname === "/admin/news/edit/" + id || pathname === "/admin/event/add" || pathname === "/admin/event/edit/" + id || pathname === '/admin/ministries/add') {
            if (name === "name" || name === "update" || name === "author" || name === "topic" || name === "book" || name === "description" || name === "series" || name === "startTime" || name === "endTime" || name === "week") {
                setObjTwo({ ...objTwo, [name]: value });
            } else if (name === "image") {
                setObjTwo({ ...objTwo, image: files[0] });
            } else if (name === "audiofile") {
                setObjTwo({ ...objTwo, audiofile: files[0] });
            } else if (name === "videofile") {
                setObjTwo({ ...objTwo, videofile: files[0] });
            }
        } else if (pathname === "/admin/product/add") {
            setProductInput({ ...productInput, [name]: value });
            if (name === "image") {
                setProductInput({ ...productInput, image: files[0] })
            }
        } else if (pathname === "/admin/ministries/add") {
            setMintInput({ ...defMinitries, [name]: value })
        }
    }



    const loadingFunc = () => {
        setLogings(true)
        // loading.setLoading(false)
        setTimeout(() => {
            setLogings(false)
            // loading.setLoading(false)
            document.getElementById("modalBox").classList.add('show-box')
        }, 2000);
    }

    const subData = async (e) => {
        e.preventDefault();
        e.currentTarget.reset();
        const { name, title, link, phone, email, profile, description, education, join, overview } = obj;
        const formData = new FormData();
        if (btnTitle === 'add') {
            // const formData = new FormData();
            // setLogings(true)
            loadingFunc();
            // setTimeout(() => {
            //     setLogings(false)
            //     document.getElementById("modalBox").classList.add('show-box')
            // }, 2000);
            // setStatus("warn")
            // if (!obj.name || !obj.title || !obj.phone || !obj.email || !obj.description || !obj.join || !obj.overview || !obj.profile) {
            if (!obj.name || !obj.title || !obj.phone || !obj.email || !obj.description || !obj.join || !obj.overview || !obj.link) {
                setMsg(`Please required the data so input fields Proprly`);
                // alert("Please Input Fields Required");
                // setStatus()
                return;
            }
            formData.append("name", name);
            formData.append("title", title);
            formData.append("link", link);
            formData.append("phone", phone);
            formData.append("email", email);
            formData.append("description", description);
            formData.append("education", education);
            formData.append("join", join);
            formData.append("overview", overview);
            formData.append("profile", profile);
            // const res = await fetch('http://localhost:2000/api/admin/profile', {
            //     method: "POST",
            //     body: formData
            //     // body: JSON.stringify(formData)
            //     // headers: {"Content-Type" : "application/json"},
            //     // body: {formData}
            //     // body: formData
            //     // body: JSON.stringify(obj)
            //     // body: {formData}
            // })
            // console.log(res)
            // const data = await res.json()
            // console.log(data)
            // console.log('formData',formData)
            let res = await addProfile(obj);
            // console.log('formData',formData)
            // let res = await addProfile(formData);
            // console.log(obj)
            // let res = await addProfile(formData);
            // console.log(res)
            console.log("Profile", res)
            // console.log("Profile", res.response.data)
            // console.log("Profile", res)
            // console.log(res.data.msg)
            // console.log(res.response.data.msg)

            // console.log(res)
            // alert(res.data.msg);
            // setStatus("error")
            if (res.status === 201) {
                // document.getElementById("modalBox").classList.add('show-box')
                setStatus("success")
                // setLogings(true)
                // alert(res.data.msg)
                setObj(defVal);
                setMsg(`Thank For You ` + res.data.msg)
            } else {
                // setMsg(`Error ` + res.data.msg)
                // setMsg(`Error Data So Please input Filled Properly Right`);
                // setMsg(`Error ${res.data.msg}`);
                setMsg(`Error ${res.response.data.msg}`);
                
                setStatus("error")
            }
            // setTimeout(() => {
            //     setLogings(false)
            //     document.getElementById("modalBox").classList.add('show-box')
            // }, 2000);
            // else{
            //     alert(res.data.msg)
            // }
            // setMsg(`Error ` + res.data.msg)

        } else if (btnTitle === 'edit') {
            formData.append("name", name);
            formData.append("title", title);
            formData.append("link", link);
            formData.append("phone", phone);
            formData.append("email", email);
            formData.append("description", description);
            formData.append("education", education);
            formData.append("join", join);
            formData.append("overview", overview);
            formData.append("profile", profile);
            let res = await updateProfile(id, profileObj.profile, formData);
            if (res.status === 201) {
                // setObj(defVal);
                setStatus("success")
                // setLogings(true)
                // alert(res.data.msg)
                setObj(defVal);
                setMsg(`Thank For You ` + res.data.msg)
            } else {
                // setMsg(`Error ` + res.data.msg)
                setMsg(`Error Data So Please input Filled Properly Right`)
                setStatus("error")
            }
        }
    }
    const { name, update, author, audiofile, videofile, image, description, topic, book, series } = objTwo;
    const addData = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        e.currentTarget.reset();
        if (btnTitle === "add") {
            loadingFunc();
            // setLogings(true)
            // setTimeout(() => {
            //     setLogings(false)
            //     document.getElementById("modalBox").classList.add('show-box')
            // }, 2000);

            // console.log(objTwo);
            if (!objTwo.name) {
                setMsg(`Please required the data so input fields required`);
                // alert("Please required fields Sermon");
                return;
            }
            // const { name, update, author, view, comment, audiofile, videofile, image, description } = objTwo;
            formData.append("name", name);
            formData.append("update", update);
            formData.append("author", author);
            formData.append("topic", topic);
            formData.append("book", book);
            formData.append("series", series);
            formData.append("description", description);
            formData.append("sermonImg", image);
            formData.append("audioFile", audiofile);
            formData.append("videoFile", videofile);
            // console.log(objTwo);
            let res = await addSermon(formData);
            console.log("Res Sermon", res)
            // if(res.ok){
            if (res.status === 201) {
                setMsg(`Thank For Your ` + res.data.msg);
                setStatus("success")
            } else {
                // setMsg(`Error ` + res.data.msg)
                setMsg(`Error Data So Please input Filled Properly Right`)
                setStatus("error")
            }
        } else if (btnTitle === "edit") {
            // const { name, update, author, view, comment, audiofile, videofile, image, description } = objTwo;
            formData.append("name", name);
            formData.append("update", update);
            formData.append("author", author);
            formData.append("topic", topic);
            formData.append("book", book);
            formData.append("series", series);
            formData.append("description", description);
            formData.append("sermonImg", image);
            formData.append("audioFile", audiofile);
            formData.append("videoFile", videofile);
            // let fileObj = { image: sermonObj.image, audiofile: sermonObj.audiofile }
            // const res = await updateSermon(id, sermonObj.image, formData);
            // let sermonImg = [sermonObj.image, sermonObj.audiofile, sermonObj.videofile]
            const res = await updateSermon(id, sermonObj.image, sermonObj.audiofile, formData);
            console.log(res);
            if (res.status == 201) {
                setObjTwo(defValTwo);
            }
            // console.log(res);
            // const res = await updateSermon(id, objTwo);
        }
        // const res = await addSermon(objTwo);
        // const res = await addSermon(formData);
        // console.log(res);
        // if (res.status == 201) {
        //     setObjTwo(defValTwo);
        // }
        // console.log(objTwo.image);
        // console.log(objTwo);
    }
    // console.log(products);
    // console.log(sermonObj);
    // console.log(btnTitle);

    const addNews = async (e) => {
        loadingFunc();
        // setLogings(true)
        // setTimeout(() => {
        //     setLogings(false)
        //     document.getElementById("modalBox").classList.add('show-box')
        // }, 2000);
        // alert("Add News")
        // console.log(objTwo);
        delete objTwo.audiofile;
        delete objTwo.videofile;
        delete objTwo.book;
        delete objTwo.series;
        delete objTwo.topic;
        console.log(objTwo);
        e.preventDefault();
        const formData = new FormData();
        e.currentTarget.reset();
        if (btnTitle === "add") {
            if (!objTwo.name || !objTwo.update) {
                // alert("Plz input fields required News");
                setMsg(`Please required the data so input fields required`);

                return;
            }
            formData.append("name", name);

            formData.append("update", update);
            formData.append("author", author);
            formData.append("description", description);
            formData.append("newsImg", image);
            // const res = await addNewsServer(objTwo);
            // const res = await addNewsServer(formData);
            // e.currentTarget.reset();

            let res = await addNewsServer(formData);
            if (res.status === 201) {
                setObjTwo(defValTwo);
                setMsg(`Thank For Your ${res.data.msg}`);
                setStatus("success")
            } else {
                setMsg(`Please Error the data so input fields Error`);
                setStatus("error")
            }

            // console.log(res);
        } else if (btnTitle === "edit") {
            // alert("Edit News");
            // e.currentTarget.reset();
            formData.append("name", name);
            formData.append("update", update);
            formData.append("author", author);
            // formData.append("view", view);
            // formData.append("comment", comment);
            formData.append("description", description);
            formData.append("newsImg", image);
            const res = await updateNews(id, newsObj.image, formData);

            if (res.status == 201) {
                alert(res.data.msg);
                setObjTwo(defValTwo);

            }
            // console.log(res);
        }
        // if (res.status == 201) {
        //     setObjTwo(defValTwo);
        //     // setObjTwo(defValTwo);
        // }
        // alert("news")
        // alert(`${objTwo.name} ${objTwo.author} ${objTwo.image} ${objTwo.view} ${objTwo.comment} ${objTwo.update} ${objTwo.description}`);
        // console.log(objTwo);
    }

    const addBlog = async (e) => {
        // alert(objTwo.name)
        // alert("Add Blog")
        // console.log(objTwo);
        delete objTwo.audiofile;
        delete objTwo.videofile;
        delete objTwo.book;
        delete objTwo.series;
        delete objTwo.topic;
        // console.log(objTwo);
        e.preventDefault();
        e.currentTarget.reset();
        if (!objTwo.name || !objTwo.update) {
            alert("Plz input fields required Blog");
            return;
        }

        const formData = new FormData();
        if (btnTitle === "add") {
            // alert(objTwo.name + objTwo.update + objTwo.author + objTwo.description + objTwo.image)
            // alert("blog")
            formData.append("name", name);
            formData.append("update", update);
            formData.append("author", author);
            formData.append("description", description);
            formData.append("blogImg", image);
            let res = await addBlogServer(formData);
            if (res.status === 201) {
                alert(res.data.msg);
                setObjTwo({ name: "" });
            }
        } else if (btnTitle === "edit") {
            // alert("Edit Blog")
            formData.append("name", name);
            formData.append("update", update);
            formData.append("author", author);
            formData.append("description", description);
            formData.append("blogImg", image);
            let res = await updateBlog(id, blogObj.image, formData);
            if (res.status === 201) {
                alert(res.data.msg);
                setObjTwo({ name: "" });
            }
        }
        // if (res.status == 201) {
        //     setObjTwo(defValTwo);
        //     // setObjTwo(defValTwo);
        // }
        // alert("news")
        // alert(`${objTwo.name} ${objTwo.author} ${objTwo.image} ${objTwo.view} ${objTwo.comment} ${objTwo.update} ${objTwo.description}`);
        // console.log(objTwo);
    }
    const addEvent = async (e) => {
        // console.log(objTwo);
        // loadings
        loadingFunc()
        e.preventDefault();
        e.currentTarget.reset();
        const formData = new FormData();

        if (btnTitle === "add") {
            formData.append("name", name);
            formData.append("update", update);
            formData.append("author", author);
            // formData.append("view", view);
            // formData.append("comment", comment);
            formData.append("description", description);
            formData.append("eventImg", image);
            formData.append("week", objTwo.week);
            formData.append("startTime", objTwo.startTime);
            formData.append("endTime", objTwo.endTime);
            let res = await event(formData);
            if (res.status === 201) {
                setObjTwo({ name: "" })
                setStatus("success")
                // setObjTwo(defValTwo);
                setMsg(`Thank For You ` + res.data.msg)
            } else {
                setStatus("error")
                setMsg(`Please Error ` + res.data.msg)

            }
            // console.lo
            // g(res);
            // } else if (btnTitle === "edit"){
        } else {
            // alert("edit")
            formData.append("name", name);
            formData.append("update", update);
            formData.append("author", author);
            formData.append("description", description);
            formData.append("eventImg", image);
            formData.append("week", objTwo.week);
            formData.append("startTime", objTwo.startTime);
            formData.append("endTime", objTwo.endTime);
            await updateEvent(id, eventObj.image, formData);
        }
    }
    const addProduct = async (e) => {
        e.preventDefault();
        e.currentTarget.reset();
        // setLogings(true)
        loadingFunc();
        // alert("Add");
        const formData = new FormData();
        if (btnTitle === "add") {
            if (!productInput.name || !productInput.image) {
                // alert("Plz input fields required News");
                setMsg(`Please required the data so input fields required`);
                return;
            }
            // alert(`${productInput.name} ${productInput.description} ${productInput.status} ${productInput.price} ${productInput.quantity} ${productInput.update} ${productInput.image} ${productInput.catagory} `);
            formData.append("title", productInput.name);
            // formData.append("update", productInput.update);
            formData.append("status", productInput.status);
            formData.append("price", productInput.price);
            formData.append("quantity", productInput.quantity);
            formData.append("catagory", productInput.catagory);
            formData.append("description", productInput.description);
            formData.append("productImg", productInput.image);
            const res = await product(formData);
            if (res.status === 201) {
                setStatus("success")
                setMsg("Thank For " + res.data.msg)
            } else {
                setStatus("error")
                setMsg("Error" + res.data.msg)
            }
            // console.log(res);
        } else {
            // alert("edit")
            if (!productInput.name || !productInput.image) {
                // alert("Plz input fields required News");
                setMsg(`Please required the data so input fields required`);
                return;
            }
        }

    }
    const cancelBox = () => {
        document.getElementById("modalBox").classList.remove('show-box')
        // document.getElementById("show-box").classList.add()
        // document.querySelector(".msg-content").style.display = 'none'
        // document.querySelector(".msg-content").style.visibility = 'hidden'
        // document.querySelector(".msg-content").style.opacity = 0
    }
    // useEffect(() => {
    //     showModalBox ? document.getElementById("modalBox").classList.add('show-box') : null
    // loadings == true ? setShowMsg(true) : null 
    // document.querySelector("body").style.filter = 'blur(10px)'
    // showMsg ? document.querySelector("body").style.filter = 'blur(10px)' : null
    // showMsg ? body.style.backdrop-filter = 'blur(10px)'
    // }, [loadings]);
    // }, []);
    // });


    const addMini = (e) => {
        e.preventDefault();
        e.currentTarget.reset();
        let formData = new FormData();
        try {
            if (!objTwo.name || !objTwo.description) {
                alert("Please Required data")
                return;
            }
            formData.append("title", objTwo.name)
            formData.append("description", objTwo.description)
            formData.append("miniImg", objTwo.image)
            let res = ministry(formData);
            if (res.status === 201) {
                setObjTwo(defValTwo)
            }


        } catch (e) {
            console.log(e);
        }

    }
    const addGallery = async (e) => {
        // alert("Hello")
        e.preventDefault();
        e.currentTarget.reset();
        // console.log("Gallery", galObj)
        // console.log(galObj)
        // let formData = new FormData();
        try {

            const formData = new FormData();
            formData.append("name", galObj.name)
            formData.append("photos", galObj.image)
            formData.append("photos", galObj.img_2)
            formData.append("photos", galObj.img_3)
            formData.append("photos", galObj.img_4)
            formData.append("photos", galObj.img_5);
            formData.append("photos", galObj.img_6);
            const res = await gallery(formData);
            console.log(res)
            //     if (!objTwo.name || !objTwo.description) {
            //         alert("Please Required data")
            //         return;
            //     }
            //     formData.append("title", objTwo.name)
            //     formData.append("galyImg", objTwo.image)
            //     let res = gallery(formData);
            //     if (res.status === 201) {
            //         setObjTwo(defValTwo)
            //     }


        } catch (e) {
            console.log("Th Err", e);
        }

    }

    useEffect(() => {
        // setProfileObj(...profiles.filter(val => val._id === id));
        setProfileObj(...profile.filter(val => val._id === id));
        if (pathname === "/admin/profile/add" || pathname === "/admin/sermon/add" || pathname === "/admin/news/add" || pathname === "/admin/event/add" || pathname === "/admin/product/add" || pathname === "/admin/ministries/add" || pathname === "/admin/blog/add" || pathname == "/admin/gallries/add") {
            setBtnTitle("add");
        } else {
            setBtnTitle("edit");
        }
        setSermonObj(...filterSermons);
        setNewsObj(...filterNews);
        setBlogObj(...blogs.filter(val => val._id === id));
        setEventObj(...filterEvents);
        setProductObj(...products.filter(val => val._id === id));
        // console.log(productObj);
        if (profileObj != null) {
            const { name, title, link, profile, phone, email, education, description, join, overview } = profileObj;
            setObj({ name, title, link, profile, phone, email, education, description, join, overview });
        }
        if (sermonObj != null) {
            const { name, author, series, description, image, update, topic, book, audiofile, videofile } = sermonObj;
            setObjTwo({ name, update, author, topic, book, series, description, image, audiofile: null, videofile: null });
        }
        if (newsObj != null) {
            const { name, author, description, image, update } = newsObj;
            setObjTwo({ name, author, update, image, description });
        }
        if (blogObj != null) {
            const { name, author, description, image, update } = blogObj;
            setObjTwo({ name, author, update, image, description });
        }
        if (eventObj != null) {
            const { name, author, description, image, update, startTime, endTime, week } = eventObj;
            setObjTwo({ name, author, update, image, description, startTime, endTime, week });
        }
        if (productObj != null) {
            const { name, status, image, quantity,
                price, description, catagory } = productObj;
            setProductInput({ name, status, image: null, quantity, catagory, description, price });

        }
    }, [profile, sermons, products]);
    return (
        <section>
            {/* <div className="layers layer-bg"></div> */}
            <div className="d-flex">
                <AdminHeader />
                <div className="container px-0">
                    <div className="conten-dashboard">
                        <div className='dash-head'>
                            <Heading title="Profile" />
                            <div className='dash-icon'>
                                <IoIosSearch />
                                <button className='btn btn-warning text-capitalize' onClick={subData}>{btnTitle} {pathname === '/admin/sermon/add' ? "Sermon" : "Profile"}</button>
                                <BsThreeDotsVertical />
                            </div>
                        </div>
                        {loading.loading ?
                            <div className='profile-info p-4'>

                                <div className='msg-content' id='modalBox'>
                                    <div className="msg-box">
                                        <button className='cross-msg-box btn btn-danger rounded-0' onClick={() => document.getElementById("modalBox").classList.remove('show-box')}><RxCross2 /></button>

                                        <figcaption>{status == "success" ? <FaCheck color='green' style={{ border: "4px solid green" }} /> : status == "error" ? <RxCross2 color='red' style={{ border: "4px solid red" }} /> : <CiWarning color='gold' style={{ border: "4px solid gold" }} />}</figcaption>
                                        <div className='msg-info'>

                                            {/* <h3 style={status === "success" ? status === "error" ? { color: "red" } : { color: "green" } : { color: "gold" }}>{status == "success" ? "Success" : status === "error" ? "Error" : "Warning"}</h3> */}

                                            <h3 style={status === "success" ? { color: "green" } : status === "error" ? { color: "red" } : { color: "gold" }}>{status == "success" ? "Success" : status === "error" ? "Error" : "Warning"}</h3>
                                            {/* <p>{status == "success" ? msg : status === "error" ? msg : msg}</p> */}
                                            <p>{msg}</p>
                                            <button className={`btn ${status == 'success' ? 'btn-success' : status === "error" ? "btn-danger" : "btn-warning"}`} onClick={() => document.getElementById("modalBox").classList.remove('show-box')}>OK</button>
                                        </div>

                                    </div>
                                </div>
                                <div className='form-group w-100'>
                                    <form method="POST" onSubmit={pathname === '/admin/profile/add' || pathname === '/admin/profile/edit/' + id ? subData : pathname === "/admin/news/add" || pathname === "/admin/news/edit/" + id ? addNews : pathname === "/admin/event/add" || pathname === "/admin/event/edit/" + id ? addEvent : pathname === "/admin/blog/add" || pathname === "/admin/blog/edit/" + id ? addBlog : pathname === "/admin/product/add" ? addProduct : pathname === "/admin/product/edit/" + id ? addProduct :
                                        pathname === '/admin/ministries/add' ? addMini : pathname === "/admin/gallries/add" ? addGallery : addData}>
                                        <div className="mb-4">
                                            <input type="text" className="form-control" name='name' placeholder={pathname === "/admin/profile/add" || pathname === "/admin/profile/edit/" + id ? "Name" : 'Title'} onChange={InputEvent} value={pathname === "/admin/profile/edit/" + id || pathname === "/admin/profile/add" ? obj.name :
                                                pathname === '/admin/product/edit/' + id ? productInput.name : objTwo.name} />
                                        </div>

                                        {pathname != "/admin/ministries/add" ?
                                            pathname === "/admin/product/add" ?
                                                <>
                                                    <div className="mb-4">
                                                        <input className="form-control" id="catagory" list='catagorys' placeholder="Catagories" name='catagory' onChange={InputEvent} />
                                                        <datalist id='catagorys'>
                                                            <option value="Clothing"></option>
                                                            <option value="Women"></option>
                                                            <option value="Poster"></option>
                                                            <option value="Book"></option>
                                                            <option value="Mens"></option>
                                                        </datalist>
                                                    </div>
                                                </>
                                                :
                                                <div className="mb-4">
                                                    <input type={location.pathname === '/admin/profile/add' || location.pathname === '/admin/profile/edit/' + id ? 'text' : 'date'} className="form-control width-control" id="" placeholder={location.pathname === '/admin/profile/add' || location.pathname === '/admin/profile/edit/' + id ? 'Title' : "Title Two"} onChange={InputEvent}
                                                        name={location.pathname === '/admin/profile/add' || location.pathname === '/admin/profile/edit/' + id ? 'title' : 'update'} required autoComplete='off' value={pathname === "/admin/sermon/edit/" + id || pathname === "/admin/news/edit/" + id || "/admin/blog/edit/" + id || pathname === "/admin/event/edit/" + id ? objTwo.update?.substring(0, 10) : obj.title} />
                                                </div>

                                            : null}
                                        {pathname !== "/admin/ministries/add" ?
                                            pathname === "/admin/event/add" || pathname === "/admin/event/edit/" + id ?
                                                <>
                                                    <div className='d-flex mb-4'>
                                                        <div className="me-2 w-100">
                                                            <input type="time" className="form-control price me-2" name="startTime" onChange={InputEvent} required autoComplete='offs' value={objTwo.startTime} />
                                                        </div>
                                                        <div className="ms-2 w-100">
                                                            <input type="time" className="form-control price me-2"
                                                                name="endTime" onChange={InputEvent} required autoComplete='offs' value={objTwo.endTime} />
                                                        </div>
                                                    </div>
                                                    <div className="mb-4">
                                                        <input type="week" className="form-control price me-2"
                                                            name="week" onChange={InputEvent} required autoComplete='offs' value={objTwo.week} />
                                                    </div>
                                                </>
                                                : null
                                            : null}
                                        {pathname !== "/admin/ministries/add" ?
                                            <div className="mb-4">
                                                <input type={location.pathname === '/admin/profile/add' || location.pathname === '/admin/profile/edit/' + id ? "text" : "txt"} className="form-control price me-2" id="" placeholder={location.pathname === '/admin/profile/add' || location.pathname === '/admin/profile/edit/' + id ? 'Profile Link' : pathname === '/admin/event/add' ? "Oragnizer" : pathname === "/admin/product/add" || pathname === "/admin/product/edit/" + id ? "Status" : "Author"}
                                                    name={location.pathname === '/admin/profile/add' || location.pathname === '/admin/profile/edit/' + id ? 'link' : pathname === "/admin/product/add" ? "status" : 'author'} onChange={InputEvent} required autoComplete='offs' value={pathname === "/admin/sermon/edit/" + id ||
                                                        pathname === "/admin/blog/edit/" + id ? objTwo.author : pathname === "/admin/news/edit/" + id || pathname === "/admin/event/edit/" + id ? objTwo.author : obj.link} />
                                            </div> : null}
                                        {pathname === '/admin/news/add' ? null :
                                            <div className="d-flex mb-4">
                                                <div className="w-100 me-2">
                                                    <input type={pathname === '/admin/profile/add' || pathname === '/admin/profile/edit/' + id ? "tel" : "text"} className="form-control" placeholder={pathname === '/admin/profile/add' ? 'Phone Number' : pathname === "/admin/product/add" ? "Quantity" : "Topic"}
                                                        onChange={InputEvent}
                                                        name={location.pathname === '/admin/profile/add' || location.pathname === '/admin/profile/edit/' + id ? 'phone' : pathname === "/admin/product/add" ? "quantity" : "topic"}
                                                        value={pathname === "/admin/sermon/edit/" + id || pathname === "/admin/news/edit/" + id || pathname === "/admin/event/edit/" + id ? objTwo.topic : obj.phone} />
                                                </div>

                                                <div className="w-100 ms-2">
                                                    <input
                                                        type={location.pathname === '/admin/profile/add' || location.pathname === '/admin/profile/edit' + id ? "email" : "txt"} className="form-control"
                                                        placeholder={location.pathname === '/admin/profile/add' || location.pathname === '/admin/profile/edit/' + id ? 'Email Address' : pathname === "/admin/product/add" ? "Price" : "Book"} onChange={InputEvent}
                                                        name={pathname === '/admin/profile/add' || pathname === '/admin/profile/edit/' + id ? 'email' : pathname === "/admin/product/add" ? "price" : 'book'}
                                                        requireds value={pathname === "/admin/sermon/edit/" + id || pathname === "/admin/news/edit/" + id || pathname === "/admin/event/edit/" + id ? objTwo.book : obj.email} />
                                                </div>
                                            </div>}
                                        <div className="mb-4">
                                            {pathname === "/admin/sermon/add" ? <input type="text" className="form-control" name='series' placeholder="Series" onChange={InputEvent} required /> : null}
                                        </div>

                                        {/* {pathname !== "/admin/ministries/add" && pathname !== '/admin/sermon/add' && pathname !== '/admin/sermon/edit/'+id && pathname !== '/admin/blog/add'  ? */}

                                        {/* {pathname === "/admin/profile/add" || pathname === '/admin/profile/edit/'+id  ?
                                            <div className="mb-4 textBox">
                                                <textarea className="form-control" id="" rows="2" name='short-desc' required autoComplete="off" placeholder='Eduaction'
                                                    onChange={InputEvent} value={obj.education}></textarea>
                                            </div>
                                            : null} */}
                                        {pathname == '/admin/gallries/add' ? null : <div className="mb-4 textBox">
                                            <textarea className="form-control" id="" rows="10" name='description' required autoComplete="off" placeholder='Description'
                                                onChange={InputEvent} value={pathname === "/admin/sermon/edit/" + id || pathname === "/admin/news/edit/" + id || pathname === "/admin/blog/edit/" + id || pathname === "/admin/event/edit/" + id ? objTwo.description : obj.description}></textarea>
                                        </div>}



                                        {/* {pathname === "/admin/ministries/add" ? <div className="mb-4">
                                            <label htmlFor="" className="form-label">File Image Minitries</label>
                                            <input className="form-control pb-3"
                                                type="file" name="minitry-image" onChange={InputEvent} autoComplete="off" />
                                        </div> : null} */}



                                        {pathname === "/admin/latest-news/add" || "/admin/latest-news/edit/" + id ? <div className="mb-4">
                                            <label htmlFor="" className="form-label">File Image News</label>
                                            <input className="form-control pb-3"
                                                type="file" name={pathname === '/admin/profile/add' || pathname === '/admin/profile/edit/' + id ? "profile" : 'image'} onChange={InputEvent} autoComplete="off" accept='.jpg, .png, .jpeg' multiple />
                                            {/* image/jpg, .png, .jpeg */}
                                        </div> : null}
                                        {pathname === '/admin/profile/add' || pathname === '/admin/profile/edit/' + id ?
                                            <>
                                                <div className="mb-4 textBox">
                                                    <textarea className="form-control" id="" rows="2" name='education' required autoComplete="off" placeholder='Eduaction'
                                                        onChange={InputEvent} value={obj.education}></textarea>
                                                </div>
                                                <div className="mb-4 textBox">
                                                    <textarea className="form-control" id="" rows="2" name='join' required autoComplete="off" placeholder='Join on Mount Minitries'
                                                        onChange={InputEvent} value={obj.join}></textarea>
                                                </div>
                                                <div className="mb-4 textBox">
                                                    <textarea className="form-control px-3" id="" rows="10" name='overview' required autoComplete="off" placeholder='Pastor Overview'
                                                        onChange={InputEvent} value={obj.overview}
                                                        ></textarea>
                                                        <span className='chars'>255</span>

                                                </div>
                                            </>
                                            :
                                            pathname === '/admin/sermon/add' || '/admin/sermon/edit' ?
                                                <>
                                                    {pathname !== "/admin/product/add" ?
                                                        <>
                                                            <div className="mb-3">
                                                                <label htmlFor="" className="form-label">Audio File</label>
                                                                {/* <input type="file" accept="video/*"></input> */}
                                                                {/* <input className="form-control" type="file" id="file" multiple /> */}
                                                                {/* <input className="form-control" type="file" id="file" accept='video/*' /> */}
                                                                {/* <label htmlFor="File" className="form-label">Video Files</label> */}
                                                                <input className="form-control" type="file" id="" accept='audio/*' name='audiofile' onChange={InputEvent} />
                                                            </div>
                                                            <div className='mb-3'>
                                                                <label htmlFor="" className="form-label">Video File</label>
                                                                <input className="form-control" type="file" id="" accept='video/*' name='videofile' onChange={InputEvent} />
                                                            </div>
                                                        </>
                                                        : null}
                                                </> : null
                                        }
                                        <div class="mb-3">
                                            <input type="text" className="form-control" id="" placeholder="Button Number" />
                                        </div>
                                        <div className="catagorybtns">
                                            <div className="mb-4 form-check">
                                                <input type="checkbox" className="form-check-input" id="exampleCheck1" onChange={InputEvent} required autoComplete="off" />
                                                <label className="form-check-label" htmlFor="exampleCheck1">Save As Draft</label>
                                            </div>

                                            {/* <input type="text" className="form-control price ms-2" id="" placeholder='Image URL' onChange={InputEvent} name='image' required autoComplete="offs" value={obj.image} /> */}
                                            {/* <button type="submit" id='btnSliderTitle' className="btn btn-primary text-capitalize" onClick={subData}>{btnTitle + location.pathname === '/admin/sermon/add' ? ' Sermom' : " Profile"}</button> */}


                                            {/* <button type="submit" id='btnSliderTitle' className="btn btn-primary text-capitalize" onClick={pathname === '/admin/profile/add' ? subData : pathname === '/admin/latest-news/add' ? addNews : addData}>{btnTitle} {pathname === '/admin/sermon/add' ? 'Sermom' : pathname === '/admin/latest-news/add' ? "News" : "Profile"}</button> */}

                                            {/* <label for="exampleDataList" class="form-label">Datalist example</label>
<input class="form-control" list="datalistOptions" id="exampleDataList" placeholder="Type to search..."></input>
<datalist id="datalistOptions">
  <option value="San Francisco">
  <option value="New York">
  <option value="Seattle">
  <option value="Los Angeles">
  <option value="Chicago">
</datalist> */}

                                            {/* <button disabled={true}>Sub</button> */}

                                            <div className='btn-add-data'>
                                                <button disabled={loadings ? true : false} type="submit" id='btnSliderTitle' className="btn-add">{btnTitle} {pathname === "/admin/event/add" ? "Event" : pathname === "/admin/news/add" ? "News" : pathname === "/admin/blog/add" ? "Blog" : pathname === "/admin/sermon/add" ? "Sermon" : pathname === "/admin/gallries/add" ?
                                                    "Gallery" : "Profile"}</button>
                                                {/* <button disabled={loading.loading ? true : false} type="submit" id='btnSliderTitle' className="btn-add">{btnTitle} {pathname === "/admin/event/add" ? "Event" : pathname === "/admin/news/add" ? "News" : pathname === "/admin/blog/add" ? "Blog" : pathname === "/admin/sermon/add" ? "Sermon" : "Profile"}</button> */}



                                                {/* {loadings ? <div className="loading"></div> :
                                                    showMsg ? <h2>Show Message Box</h2>
                                                        : null} */}

                                                {/* {loadings ? <div className="loading"></div> : null} */}
                                                {/* {loadings ? <div className="loading"></div> : document.getElementById("modalBox").classList.add('show-box')} */}
                                                {loadings ? <div className="loading"></div> : null}
                                                {/* {loading.loading ? <div className="loading"></div> : null} */}
                                                {/* {loadings ? <div className="loading"></div> : showModalBox ? } */}
                                            </div>

                                        </div>
                                    </form>
                                </div>
                            </div> : <LoadingBox />}
                    </div>
                </div>
            </div>
        </section>
    )
}
{/* .email ?? objTwo.comment} /> */ }
