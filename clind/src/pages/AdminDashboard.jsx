import React, { useEffect, useState } from 'react'
// import axios from 'axios'
import { Navigate, Outlet, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify';
import { Login } from './Login';
import { useAuth } from '../hook/useAuth';
import { adminPost } from '../api/serverapi';
export const AdminDashboard = () => {
    const obj = { email: "", password: "" }
    const [pending, setPending] = useState(false);
    const navigate = useNavigate();

    let { isLoggedIn, stroageInToken } = useAuth();
    // if (!isLoggedIn) {
    //     navigate('/admin')
    // } else {
    //     navigate('/admin/dasboard')
    // }    // console.log(isLoggedIn);
    // const isLoggedIn = localStorage.getItem("token");
    // const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem("token"));
    // console.log(isLoggedIn);
    const [inputEvent, setInputEvent] = useState(obj);
    const InputEvent = (e) => {
        const { value, name } = e.target;
        setInputEvent({ ...inputEvent, [name]: value });
    }
    // useEffect(()=>{
    // PROD_API="http://localhost:5173/src/products.json"

    // console.log(import.meta.env.API_URL);

    // })
    const handelAdminEvent = async (e) => {
        e.preventDefault();
        // setPending(true);

        // setTimeout(() => {
        //     setPending(false);
        // }, 3000);


        // if(!inputEvent.email && !inputEvent.password){}
        const res = await adminPost(inputEvent);
        console.log(res);
        if (res.status === 201) {
            // toast.success(res.data.message, {
            //     autoClose: 3000,
            // });
            setInputEvent(obj);
            stroageInToken(res.data.token);
            navigate("/admin/dashboard");
        } else {
            setInputEvent(obj);
            // if (document.querySelector('.login-container')) {
            // useEffect(()=>{
                document.querySelector('.login-container').style.animationName = 'bounce';
                document.querySelector('.login-container').style.animationDuration = '.8s';
                document.querySelector('.login-container').style.animationTimingFunction = 'linear';
            // },[]);
            // }

            // document.querySelector('form').style.animationIterationCount = 'infinite';
            // toast.error(res.response.data.message, {
            //     autoClose: 3000,
            // });
        }
        // if(isValid){
        //    setInputEvent(obj);
        // //    stroageInToken(d) 
        // }
        // adminPost(inputEvent);
        // console.log(isValid);
        // try {
        //     setPending(true);
        //     setTimeout(() => {
        //         setPending(false);
        //     }, 3000);
        //     if (!inputEvent.email || !inputEvent.password) {
        //         toast.warn("Please Required Fileds", {
        //             autoClose: 3000,
        //         })
        //         return;
        //     }
        //     // const URI = import.meta.env.API_URL;
        //     const URI = "http://localhost:2000/api/admin";
        //     const res = await fetch(URI, {
        //         method: "POST",
        //         headers: { "Content-Type": "application/json" },
        //         body: JSON.stringify(inputEvent)
        //     });
        //     setInputEvent(obj);
        //     const data = await res.json();
        //     if (res.status === 201) {
        //         // let serverToken = data.token;
        //         // localStorage.setItem('token', serverToken);
        //         // setInputEvent(obj);
        //         // setIsLoggedIn(true);
        //         toast.success(data.message, {
        //             autoClose: 3000,
        //         });
        //         navigate('/admin/dashboard');
        //         stroageInToken(data.token);
        //         // navigate('/dashboard');
        //         // <Outlet />; 
        //         return;
        //     }
        //     // setIsLoggedIn(false);
        //     toast.error(data.message, {
        //         autoClose: 3000,
        //     })


        // const res = await fetch('http://localhost:2000/api/admin', {
        //     method: "POST",
        //     headers: { "Content-Type": "application/json" },
        //     body: JSON.stringify(obj)

        // });
        // alert(`Email ${inputEvent.email} Password ${inputEvent.password}`)
        // document.querySelector('.login-container').style.transform = 'translateX(-100px)'
        //  document.querySelector('.login-container').style.transform = 'translateY(100px)'
        //  document.querySelector('.login-container').style.transform = 'translateZ(10px)'

        // } catch (err) {
        //     console.log(err);
        // }
        // alert("ca")
        // return <Navigate to='/admin/dashboard'/>
    }
    useEffect(() => {
        !isLoggedIn ? navigate('/admin') : navigate('/admin/dashboard');
        // if (location.pathname == "/admin") {
        // if (!isLoggedIn) {
        //     navigate('/admin')
        // } else {
        //     navigate('/admin/dashboard');
        // }
        // }
    }, [isLoggedIn])
    return (
        <>
            {/* {location.pathname === "/admin" ? <section className="login-page">
                <div className="auth-content">
                    <div className="login-img">
                        <img src="/images/mountolive.webp" alt="" />
                    </div>
                    <div className="login-container">
                        <form method='POST' onSubmit={handelAdminEvent}>
                            <div className="mb-3">
                                <label htmlFor="email">Admin</label>
                                <input type="email" name="email" onChange={InputEvent} value={inputEvent.email} required autoComplete='offs' autoFocus />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="password">Passwrod</label>
                                <input type="password" name="password" id="" onChange={InputEvent} value={inputEvent.password} required autoComplete='off' />
                            </div>
                            <div className="checkBoxBtn">
                                <div className="d-flex align-items-center">
                                    <input type="checkbox" />
                                    <label for="" className="">Remember Me</label>
                                </div>
                                <button disabled={pending} className="btn btn-dark">Log ins</button>
                            </div>
                        </form>
                    </div>
                    <p className="text-center pt-3">Lost your password?</p>
                </div>
            </section> : null} */}
            {/* {!isLoggedIn ? <Navigate to="/admin" />  : <Outlet />} */}
            {!isLoggedIn ? <section className="login-page">
                <div className="auth-content">
                    <div className="login-img">
                        <img src="/images/mountolive.webp" alt="" />
                    </div>
                    {isLoggedIn == true ? <div className="error text-center ">
                        <p>Incorrect details</p>
                    </div> : null}

                    <div className="login-container">
                        <form method='POST' onSubmit={handelAdminEvent}>
                            <div className="mb-3">
                                <label htmlFor="email">Email Address</label>
                                <input type="email" name="email" onChange={InputEvent} value={inputEvent.email} required autoComplete='off' autoFocus />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="password">Passwrod</label>
                                <input type="password" name="password" id="" onChange={InputEvent} value={inputEvent.password} required autoComplete='off' />
                            </div>
                            <div className="checkBoxBtn">
                                <div className="d-flex align-items-center">
                                    <input type="checkbox" />
                                    <label for="" className="">Remember Me</label>
                                </div>
                                <button disabled={pending} className="btn btn-dark">Log in</button>
                            </div>
                        </form>
                    </div>
                    <p className="text-center pt-3">Lost your password?</p>
                </div>
            </section> : <Outlet />}
        </>
    )
}