import React, { useEffect, useRef, useState } from 'react'
import { useLoading } from '../hook/useLoading'
import { LoadingBox } from '../component/LoadingBox';
import { Link } from 'react-router-dom';
import { parse } from 'dotenv';
import { login, register } from '../api/serverapi';

export const Login = () => {
    const loading = useLoading();
    // const [obj, setObj] = useState({name:"", email: '', passord: ''});
    // const name = useRef("");
    // const email = useRef("");
    // const password = useRef("");
    // useEffect(()=>{
    // setObj({name:name.current.value, email:email.current.value, passord:password.current.value})
    // },[name,email,password])
    // },[name,email,password])
    // },[])
    const registerSub = async (e) => {
        e.preventDefault();
        //  e.currentTarget.reset();
        // e.curTarget.reset();
        // console.log(e)
        const obj = { name: e.target[0].value, email: e.target[1].value, password: e.target[2].value };
        // console.log(obj)
        const res = await register(obj);
        console.log(res)

        if (res.status == 201) {
            alert(res.data.msg);
            e.target[0].value = ''
            e.target[1].value = ''
            e.target[2].value = ''
        } else {
            alert(res.response.data.msg)
        }
        // console.log(e.target[0].value)
        // console.log(e.target[1].value)
        // console.log(e.target[2].value)
        // console.log(e.target[3].value)
        // e.current.target.reset()
        // console.log(obj)
    }
    const loginSub = async (e) => {
        e.preventDefault();
        // let formData = new FormData();
        let obj = { email: e.target.email.value, password: e.target.password.value }
        // formData.append("email", e.target.email.value);
        // formData.append("password", e.target.password.value);
        let res = await login(obj);
        if (!res.ok) {
            document.querySelector('.login-container').style.animationName = 'bounce';
            document.querySelector('.login-container').style.animationDuration = '.8s';
            document.querySelector('.login-container').style.animationTimingFunction = 'linear';
            // document.querySelector('.login-container').style.animationIterationCount = 'infinite';

        } else {
            alert(res.data.msg)
        }
        // console.log(res)
        // console.log(e.target[0].value)
        // console.log(e.target[1].value)
        // console.log(e.target.email.value)
        // console.log(e.target.password.value)
        // e.currentTarget.reset()
        // alert("Login");
        // document.querySelector('.login-container').style.animationName = 'bounce';
        // document.querySelector('.login-container').style.animationDuration = '.8s';
        // document.querySelector('.login-container').style.animationTimingFunction = 'linear';


    }
    // console.log(name.current.value)
    const { pathname } = location
    return (
        loading ?
            <section className="login-page">
                <div className="auth-content">
                    <div className="login-img">
                        <img src="images/mountolive.webp" alt="" />
                    </div>
                    <div className="login-container">
                        <form action="" method="post" onSubmit={pathname == '/register' ? registerSub : loginSub}>
                            {/* <form action="" method="post" onSubmit={(e)=> e.currentTarget.reset()}> */}
                            {pathname === "/register" ?
                                <div className="mb-3">
                                    <label for="">Username or Email Address</label>
                                    {/* <input type="text" name="name" id="" ref={name} /> */}
                                    {/* <input type="text" name="name" id="" autoCorrect="cano" /> */}
                                    <input type="text" name="name" id="" />
                                </div>
                                : null}
                            <div className="mb-3">
                                <label for="">Email Address</label>
                                <input type="email" name="email" id="" autoComplete="off" />
                            </div>
                            <div className="mb-3">
                                <label for="">Passwrod</label>
                                <input type="password" name="password" id="" autoComplete="off" />
                            </div>
                            <div className="checkBoxBtn">
                                {pathname !== "/register" ?
                                    <div className="d-flex">
                                        <input type="checkbox" />
                                        <label for="" className="py-0">Remember Me</label>
                                    </div>
                                    : null}
                                <button className="btn btn-dark">{pathname == '/login' ? 'Log in' : "Register"}</button>
                            </div>
                        </form>
                    </div>
                    {pathname == '/login' ?
                        <p className="text-center pt-3">Lost your password?</p> : null}
                    <Link className="text-center pt-3 d-block text-decoration-none" to={pathname === "/login" ? '/register' : '/login'}>
                        {pathname === '/login' ? 'You want to Crate Account ?' : 'Already \' You have Created Account ?'}</Link>
                </div>
            </section> : <LoadingBox />
    )
}
