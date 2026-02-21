import React, { useEffect, useState } from 'react'
import { BsThreeDotsVertical } from 'react-icons/bs'
import { IoIosSearch } from 'react-icons/io'
import { Heading } from '../../component/header/DashHead'
import { AdminHeader } from '../../component/header/AdminHeader'
import { Form, useParams } from 'react-router-dom'
import { addSliders, carasouelsAdd, getCarasouelServer, getSlider, updateSliderServer } from '../../api/serverapi'
import { useReducer } from 'react'
import axios from 'axios'
const user = {
    title: "", short_title: "", status: "", description: "", file: {}
}
export const SliderAdd = () => {
    const { id } = useParams();
    const [obj, setObj] = useState(user);
    let [slider, setSlider] = useState({});
    let [carasouel, setCarasouel] = useState({});
    // console.log("Cara ", carasouel)
    // const [carasouel, setCarasouel] = useState(user);
    const sliders = getSlider();
    const [loadings, setLogings] = useState(true);
    
    let carasouels = getCarasouelServer();
    // console.log("Carasol "+ carasouels);
    const { pathname } = location;
    const InputEvent = (e) => {
        const { name, value, files } = e.target;
        if (name === "title" || name === "short_title" || name === "status" || name === "description") {
            setObj({ ...obj, [name]: value });
        }
        else if (name === 'file') {
            setObj({ ...obj, file: files[0] });
        }
    }
    // console.log(slider.file);
    const addSlider = async (e) => {
        console.log("The " + obj);
        try {
            // console.log(e);
            e.preventDefault();
            e.currentTarget.reset();
            // console.log(e.currentTarget);
            // console.log(e.currentTarget.reset());
            // console.log(e.reset());
            if (!obj.title || !obj.short_title) {
                alert('Please title is required');
                return;
            }
            const formData = new FormData();
            // formData.append("obj", obj);
            formData.append("title", obj.title);
            formData.append("short_title", obj.short_title);
            formData.append("status", obj.status);
            // formData.append("update", obj.update);
            formData.append("description", obj.description);
            formData.append("file", obj.file);
            const res = await addSliders(formData);
            if (res.status == 201) {
                setObj(user);
            }
        } catch (err) {
            console.log('The ' + err);
            return err;
        }
    }

    // let objs = {name: 'canno'};
    // objs.
    const addCarasouel = async (e) => {
        // delete user.short_title
        delete obj.short_title
        // obj.short_title = null

        try {
            e.preventDefault();
            e.currentTarget.reset();
            // console.log(e.currentTarget);
            // console.log(e.currentTarget.reset());
            if (!obj.title || !obj.description) {
                alert('Please title is required');
                return;
            }
            const formData = new FormData();
            // formData.append("obj", obj);
            formData.append("title", obj.title);
            formData.append("status", obj.status);
            // formData.append("smTitle", obj.short_title);
            formData.append("description", obj.description);
            formData.append("file", obj.file);
            // const res = await addSliders(formData);
            // const res = await carasouel(formData);
            const res = await carasouelsAdd(formData);
            if (res.status === 201) {
                setObj(user)
            }
        } catch (err) {
            console.log('The Err ' + err);
            return err;
        }
    }
    let filterData = sliders.filter(val => val._id === id);
    useEffect(() => {
        setSlider(...filterData);
        setCarasouel(...carasouels.filter(val => val._id === id));
        if (slider != null) {
            const { title, short_title, status, updatedAt, description, file } = slider;
            setObj({ title, short_title, status, update: updatedAt?.substring(0, 10), description, file });
        }
        if (carasouel != null) {
            const { title, status, updatedAt, description, file } = carasouel;
            setObj({ title, status, update: updatedAt?.substring(0, 10), description, file });
        }
        if (pathname == '/admin/slider/addition') {
            document.getElementById('btnSliderTitle').innerText = "Add Sliders"
        } else if (pathname == '/admin/carasouel/addition') {
            document.getElementById('btnSliderTitle').innerText = "Add Carasouel"
        } else {
            document.getElementById('btnSliderTitle').innerText = "Update Sliders"
        }
    }, [sliders, slider]);
    // }, [sliders, id, slider]);
    // console.log(obj.file);
    const updateSlider = async (e) => {
        e.preventDefault();
        e.currentTarget.reset();


        const formData = new FormData();
        // formData.append("obj", obj);
        formData.append("title", obj.title);
        formData.append("short_title", obj.short_title);
        formData.append("status", obj.status);
        // formData.append("update", obj.update);
        formData.append("description", obj.description);
        formData.append("file", obj.file);

        // let res = await updateSliderServer(id, obj);
        // let res = await updateSliderServer(slider.file, formData);
        let res = await updateSliderServer(id, slider.file, formData);
        // let res = await updateSliderServer(id, obj.file, formData);
        if (res.status === 201) {
            // e.currentTarget.reset();
            setObj(user);
        }
        // res.status === 201 ? setObj(user) : null;
    }
    const updateCara = async (e) => {
        alert("Update Carasoul")
        e.preventDefault();
        e.currentTarget.reset();
        const formData = new FormData();
        formData.append("title", obj.title);
        formData.append("status", obj.status);
        formData.append("description", obj.description);
        formData.append("file", obj.file);

        // let res = await updateSliderServer(id, obj);
        // let res = await updateSliderServer(slider.file, formData);
        let res = await updateSliderServer(id, carasouel.file, formData);
        // let res = await updateSliderServer(id, obj.file, formData);
        if (res.status === 201) {
            // e.currentTarget.reset();
            setObj(user);
        }
        // res.status === 201 ? setObj(user) : null;
    }
    return (
        <div className='d-flex'>
            <AdminHeader />
            <div className="container px-0">
                <div className="conten-dashboard">
                    {/* <div className='d-flex w-100'> */}
                    <div className='dash-head'>
                        <Heading title="Sliders" />
                        {/* <h4>Dashboard</h4> */}
                        {/* <DashHead title="Dashboard" /> */}
                        <div className='dash-icon'>
                            <IoIosSearch />
                            <button className='btn btn-warning'>Sliders</button>
                            <BsThreeDotsVertical />
                        </div>
                    </div>
                    <div className='content-info'>
                        <div className="main-table-rows p-4">
                            <div className="form-group">
                                {/* <form method="POST" encType="multipart/form-data"> */}
                                <form method="POST" onSubmit={pathname === "/admin/slider/addition" ? addSlider : pathname == '/admin/carasouel/addition' ? addCarasouel : updateSlider}>
                                    <div className="mb-4">
                                        <input type="text" className="form-control" id="" aria-describedby="emailHelp" name='title' placeholder='Title' onChange={InputEvent} required autoFocus value={obj.title} />
                                    </div>
                                    {pathname === '/admin/slider/addition' || pathname === '/admin/slider/edit/' + id ? <div className="mb-4">
                                        <input type="text" className="form-control width-control" id="" placeholder='Small Title' onChange={InputEvent} name='short_title' required value={obj.short_title} autoComplete='offs' />
                                    </div> : null
                                    }
                                    {/* <div className="mb-4 form-two-field"> */}
                                    {/* {pathname === "/admin/carasouel/addition" || pathname === "/admin/slider/addition" ? */}
                                    <div className="mb-4 form-two-field">
                                        <input type="text" className="form-control me-2" id="" placeholder='Status' onChange={InputEvent} name='status' autoComplete="offs" value={obj.status} />

                                        {pathname === '/admin/carasouel/addition' || pathname === '/admin/slider/addition' ? null :
                                            <input type="date" className="form-control ms-2" id="" placeholder='Type' onChange={InputEvent} name='update' value={obj.update} />
                                        }
                                        {/* <input type="text" className="form-control price ms-2" id="" placeholder='Image Name' onChange={InputEvent} name='image' required autoComplete="offs" value={obj.image} /> */}

                                    </div>
                                    {/* : null} */}

                                    {/* <div className="mb-4">
                                        <input type="date" className="form-control width-control" id="" placeholder='Type' onChange={InputEvent} name='update' required value={obj.update} />
                                    </div> */}
                                    <div className="mb-4 textBox">
                                        <label for="Description" className="form-label">Description</label>
                                        <textarea className="form-control" id="" rows="4" name='description' required autoComplete="off"
                                            onChange={InputEvent} value={obj.description}></textarea>
                                    </div>
                                    <div className="mb-4">
                                        <label htmlFor="" className="form-label">File Image</label>
                                        {/* <input className="form-control" type="file" name='file' onChange={(e) => setFile(e.target.files[0])} /> */}
                                        <input className="form-control pb-3" type="file" name='file' onChange={InputEvent} requireds />
                                        {/* <input className="form-control" type="file" id="fileImg" name='file' onChange={(e) => setFile(e.target.files)} /> */}
                                    </div>
                                    <div className="catagorybtns">
                                        <div className="mb-4 form-check">
                                            <input type="checkbox" className="form-check-input" id="exampleCheck1" onChange={InputEvent} required autoComplete="off" />
                                            <label className="form-check-label" htmlFor="exampleCheck1">Save As Draft</label>
                                        </div>
                                        {/* <button type="submit" id='btnSliderTitle' className="btn btn-primary" onClick={location.pathname === '/admin/slider/addition' ? addSlider : updateSlider} ></button> */}
                                        {/* <button type="submit" id='btnSliderTitle' className="btn btn-primary" onClick={addSlider}>{"btnSlide"}</button> */}
                                        {/* <button type="submit" id='btnSliderTitle' className="btn btn-primary" onClick={(e) => dispacth(slider != null ? { type: 'edit', event: e } : { type: 'add', event: e })}></button> */}
                                        {/* <button type="submit" id='btnSliderTitle' className="btn btn-primary" onClick={location.pathname === '/admin/slider/addition' ? addSlider : updateSlider}></button> */}
                                        <div className="btn-add-data">
                                        <button type="submit" id='btnSliderTitle' className="btns btn-primarys"></button>
                                       {loadings ? <div className="loading"></div> : null}
                                        </div>
                                       
                                            {/* <div className='btn-add-data'>
                                                <button disabled={loadings ? true : false} type="submit" id='btnSliderTitle' className="btn btn-primary">{"Add"}</button>
                                                {loadings ? <div className="loading"></div> : null}
                                            </div> */}

                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}