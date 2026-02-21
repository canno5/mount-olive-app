import React, { useState } from 'react'
import { useLoading } from '../hook/useLoading';
import { NavLink, useLocation, useParams } from 'react-router-dom';
import { PsInoArr } from '../arrays/psinfoarr';
import { useEffect } from 'react';
import { LoadingBox } from '../component/LoadingBox';
import { useProfile } from '../hook/useProfile';
export const ViewProfile = () => {
    // const [profiles, setProfiles] = useState([]);
    const loading = useLoading();
    const { id } = useParams();
    const [data, setData] = useState({});
    let profiles = useProfile();
    console.log(profiles);
    // const [obj, setObj] = useState({});
    // const [profiles, setProfiles] = useState([]);
    // const title = id.replace(" ", "-").toLowerCase();
    //  console.log(title);
    // console.log(id);
    // useLocation();
    // if(location.pathname === '/people/deeshan-prevaiz'){
    //     const profiles = useProfile(6);
    //     return;
    // }
    // else{
        // const profiles = useProfile(0);
        // const getData = async ()=>{
        //     const profiles = await useProfile(1);
        //     setProfiles(profiles.data.msg);
        //     // setObj(profiles.data);
        // }

        // console.log(obj);
        // console.log(profiles);
        // useEffect(async ()=>{
        //     let data = await getProfile();
        //     console.log(data);
        // },[])
    // }
    // console.log(location.pathname);



    // console.log(id);
    // console.log(id.replace("", " "));

    // let title = id.replaceAll("-", " ").toLocaleUpperCase();
    // let title = id.replaceAll("-", " ").toLowerCase();
    // console.log(title);
    // title.replaceAll(" ", "-").toLowerCase()
    useEffect(() => {
        // getData();
        setData(...profiles.filter(val => val.name.replaceAll(" ", "-").toLowerCase() === id));
        // console.log('canno');
        // setData(...profiles.filter(val => val.name.replaceAll(" ", "-").toLowerCase() === id));
        // if(data != null){
            // setData(...profiles.filter(val => val?.name.replaceAll(" ", "-").toLowerCase() === id));
        // }
        // setData(...PsInoArr.filter(val => val.prTitle.toUpperCase() === title));
        // setData(...PsInoArr.filter(val => val.prTitle === title));
        // setData(...PsInoArr.filter(val => val.prTitle.repeat(" ", "_").toLowerCase())) === id;
    // }, [profiles]);
    // }, [obj]);
    }, [profiles]);
    // console.log(data);
    // console.log(profiles);

    // console.log(data.img);
    return (
        loading.loading ?
            <section className="discover-section my-5">
                {/* <div className=""> */}
                <div className="ps-header">
                    <header>
                        <figure className='ps-imgBox'>
                            {/* <div className='ps-imgBox'> */}
                            <img src={`/images/${data?.profile || 'defauktplaceholder.png'}`} alt="" />
                            <div className="text">
                                <h4>{data?.title}</h4>
                                <h2>{data?.name}</h2>
                                <div className="link-icon icon">
                                    <a href="https://www.facebook.com/mtolivepk" target="_blank"><i
                                        className="fa-brands fa-facebook-f"></i></a>
                                    <a href="#"><i className="fa-brands fa-twitter"></i></a>
                                    <a href="#"><i className="fa-brands fa-instagram"></i></a>

                                    {/* <a href="#"><i className="fa-brands fa-twitter"></i></a>
                                    <a href="#"><i className="fa-brands fa-twitter"></i></a> */}
                                    {/* <a href="https://www.facebook.com/mtolivepk" target="_blank">
                                    <i className="fa-brands fa-facebook-f"></i></a> */}
                                    {/* <a href="#"><i className="fa-brands fa-twitter"></i></a>
                                    <a href="#"><i className="fa-brands fa-instagram"></i></a> */}

                                </div>
                            </div>
                            {/* <img src={`${data.img}` || "images/defauktplaceholder.jpg"}  alt="" /> */}
                        </figure>
                        <div className="ps-contact-info">
                            <h3>{data?.name}</h3>
                            <span>{data?.title}</span>
                            <p>{data?.phone}</p>
                            {/* <a href="mailto:mountoliveminitries@gmail.com">mailto:mountoliveminitries@gmail.com</a> */}
                            <a href={`mailto:${data?.email}`}>{data?.email}</a>
                        </div>
                    </header>
                    <div className="home-staff-link foat-leg ps-5">
                        <ul className='ps-0'>
                            <li><NavLink to="/">Home</NavLink></li>
                            <i class="fa-sharp fa-solid fa-chevron-right"></i>
                            <li><NavLink to="/profile">People</NavLink></li>
                            <i class="fa-sharp fa-solid fa-chevron-right"></i>
                            <li><NavLink to={`/profile/${data?.name}`}>{data?.name}</NavLink></li>
                        </ul>
                        <div className="ps-overview">
                            <p>{data?.description}</p>
                            <li className="text-uppercase fw-bold">Education</li>
                            <p>{data?.education}</p>
                            <li class="text-uppercase fw-bold">join on Mom Minitries</li>
                            <p>{data?.join}</p>
                            <li class="text-uppercase fw-bold">Pastor-overview</li>
                            <p>{data?.overview}</p>
                        </div>
                    </div>
                </div>
            </section> : <LoadingBox />
    )
}