import React, { useEffect, useState } from 'react'
import { AdminHeader } from '../../component/header/AdminHeader'
import { useParams } from 'react-router-dom'
import { useSlider } from '../../hook/useSliders';
import { Heading } from '../../component/header/DashHead';
import { BsThreeDotsVertical } from 'react-icons/bs';
import { useLoading } from '../../hook/useLoading';
import { LoadingBox } from '../../component/LoadingBox';
import { getNews, getSermons } from '../../api/serverapi';
import { useProfile } from '../../hook/useProfile';
import { useSermons } from '../../hook/useSermons';
// import {im} from '../../../../server/uploads/server/'
// import img from '../../../public/imagess/1759974300502-sermonmain.jpg'

export const Details = () => {
    const [sliderObj, setSliderObj] = useState({});
    // const [profiles, setProfiles] = useState([])
    // const [sermons, setSermons] = useState([]);
    const [events, setEvents] = useState([]);
    const [news, setNews] = useState([]);
    const [profileObj, setProfileObj] = useState();
    const [sermonObj, setSermonObj] = useState({});
    const [newsObj, setNewsObj] = useState({});
    const [eventObj, setEventObj] = useState({});
    // console.log(profileObj);
    const { id } = useParams();

    const slider = useSlider();
    let profiles = useProfile();
    const loading = useLoading();
    const { pathname } = location;
    const sermons = useSermons();
    


    console.log(profiles);
    console.log(profileObj);

    // const [profileObj, setProfileObj] = useState({});
    // console.log(news);

    // console.log(slider);
    // console.log(sliderObj);
    // console.log(profileObj);

    // const getProfile = async () => {
    //     // const res = await useProfile();
    //     // console.log(res);
    //     let res = await useProfile(1, 50);
    //     setProfiles(res.data.msg);
    //     // res.status === 200 ? setProfiles(res.data.msg) : null;
    // }
    // console.log(sermonObj);
    // const getData = async () => {
    //     const res = await getSermons(1, 50);
    //     setSermons(res.data.msg);
    // }
    const getNewsData = async ()=>{
        const data  = await  getNews();
        // console.log(data.data.data);
        // setNews(data.data.data);
        setNews(data.data.msg);
        // setNews(data.msg);
    }
    // const filterNews  = news?.filter(val=> val._id === id);
    const filterNews  = news.filter(val=> val._id === id);
    console.log(filterNews);
    // let filterItem = [...profiles].filter((val) => val._id === id);
    // let filterItem = profiles.filter((val) => val._id === id);
    // console.log(...filterItem);

    // console.log(profiles);
    // const loading = useLoading();
    // useEffect(()=>{
    //     getProfile();
    // },[profiles, id]);



    // let filterItem = [...profiles.filter(val => val._id === id)]
    // console.log(location.pathname);
    useEffect(() => {
        // if (location.pathname == `/admin/profile/detail/${id}`) {
            // getProfile();
        // }
        if (slider != null) {
            // if (slider !=[]) {
            setSliderObj(...slider.filter(val => val._id === id));
        }
        // getProfile();
        // if (profiles != []) {
        if (profiles != null) {
            // console.log('object');
            setProfileObj(...profiles.filter(val => val._id === id));
            // console.log(profileObj);
            // setProfileObj(...filterItem);
        }
        // if(news != null){
            // }
            // setSermonObj(...sermons.filter((val) => val._id === id));
            setNewsObj(...filterNews);
        // if(sermons != null){}
        // console.log('object');
        // console.log(profileObj);
        // setProfileObj(...profiles.filter(val => val._id === id));
        // setProfileObj(filterItem);

        // if (profiles != null) {
        //     setProfileObj(...profiles.filter(val => val._id === id));
        // }

        //  if (location.pathname == `/admin/sermon/detail/${id}`){
        //  }
        // getData();
        getNewsData();
        console.log('sermons');
        // }, [slider, profiles]);
    // }, [slider, profileObj]);
    }, [sermons]);
    // }, [sliderObj, profileObj]);
    // }, []);
    // }, [id]);
    // }, [slider]);
    // }, [slider,id]);
    // }, [slider,id, profiles]);

    // console.log(profiles);
    // console.log(profileObj);
    // console.log(sermons);
    // console.log(profileObj);

    // for (const element of profileObj) {
    // console.log(element);
    // }
    // console.log(sliderObj.file)
    // Object.keys(profileObj);
    // Object.keys()
    // console.log(profileObj);
    // console.log(sliderObj);
    // console.log(sermons);


    // console.log(sermonObj);
    // console.log(newsObj);
    return (

        <section>
            <div className="d-flex">
                <AdminHeader />
                <div className='sliders-content'>
                    <div className='dash-head'>
                        <Heading title={sliderObj != null ? 'Slider' : 'Profile'} />
                        {/* <h4>Dashboard</h4> */}
                        {/* <DashHead title="Dashboard" /> */}
                        {/* <div className='dash-icon'> */}
                        <BsThreeDotsVertical />
                        {/* </div> */}
                    </div>
                    {/* <div className='slider-main'> */}
                    {loading.loading ?
                        <div className="slider-box">
                            <div className="img-slider">
                                {/* <Image sr''/> */}
                                {/* <img src="/images/moutbg.jpg" alt="" /> */}
                                {/* <img src={`/images/${sliderObj.image}`} alt="" /> */}
                                {/* <img src={`/images/${sliderObj?.image || profileObj?.image || sermonObj?.image}`} alt="" /> */}
                                {/* <img src={`/imagess/${sliderObj?.file || profileObj?.image || sermonObj?.image}`} alt="" /> */}


                                {/* <img src={`/images/${sermonObj?.image || "defauktplaceholder.jpg"}`} alt="" /> */}
                                {/* <img src={`/images/${sermonObj?.image ?? "defauktplaceholder.jpg"}`} alt="" /> */}
                                {/* <img src={`/images/${sermonObj?.image ?? "defauktplaceholder.jpg"}`} alt="" /> */}
                                {/* <img src={`/images/${sermonObj?.image ?? "defauktplaceholder.jpg"}`} alt="" /> */}

                        <img src={`/images/${sliderObj?.file || profileObj?.profile || sermonObj?.image || newsObj?.image || "defauktplaceholder.png"}`} alt="server_image" />
                                {/* <img src={`/images/${sliderObj.file}`} alt="" /> */}
                                {/* <img src={sliderObj?.file || profileObj?.image || sermonObj?.image} alt="" /> */}
                            </div>
                            <div className="slider-info">
                                <h2>{sliderObj != null ? 'Slider' : 'Profile'} Information</h2>
                                <table>
                                    {/* <tbody> */}
                                    {profileObj != null ? <tr>
                                        <td>Full Name</td>
                                        <td>{profileObj.name}</td>
                                    </tr> : null}
                                    <tr>
                                        <td>Title</td>
                                        {/* <td>{sliderObj?.title || profileObj?.title || sermonObj?.name}</td> */}
                                        <td>{sliderObj?.title ?? profileObj?.title ?? sermonObj?.name ?? newsObj?.name}</td>
                                    </tr>
                                    <tr>
                                        <td>{sliderObj != null || newsObj != null? "Type" : 'Phone'}</td>
                                        <td>{sliderObj?.short_title || profileObj?.phone || sermonObj?.author || newsObj?.author}</td>
                                    </tr>
                                    <tr>
                                        <td>{sliderObj != null || newsObj != null  ? "Status" : 'Email'}</td>
                                        <td>{sliderObj?.status || profileObj?.email || sermonObj?.view || newsObj?.view}</td>
                                    </tr>
                                    <tr>
                                        <td>Update</td>
                                        <td>{sliderObj?.updatedAt.substring(0, 10) || profileObj?.createdAt || sermonObj?.update || newsObj?.update}</td>
                                    </tr>
                                    <tr>
                                        <td>Desciption</td>
                                        <td>{sliderObj?.description || profileObj?.description || sermonObj?.description || newsObj?.description}</td>
                                    </tr>
                                    {/* <tr>
                                        <td>Files Audio</td>
                                        <td>{sermonObj?.audiofile}</td>
                                    </tr> */}
                                    {pathname === '/admin/sermon/detail/' + id ?
                                        <>
                                            <div className='my-3'>
                                                <video src={`/images/${sermonObj?.videofile}`} controls width="500" height="200" title='Welcome' poster={`/images/${sermonObj?.image}`} typeof='video/mp4" '></video>
                                            </div>
                                            <div className='audio-sec'>
                                                <audio src={`/images/${sermonObj?.audiofile}`} controls></audio>
                                            </div>
                                        </>
                                        : null}
                                    {/* <source src="images\videoplayback.m4a" type="mp/3" /> */}
                                    {/* <source media="(min-width: 200)" srcset="" /> */}






                                    {profileObj != null ? <><tr>
                                        <td>Education</td>
                                        <td>{profileObj?.education}</td>
                                    </tr>
                                        <tr>
                                            <td>Join MOM</td>
                                            <td>{profileObj?.join}</td>
                                        </tr>
                                        <tr>
                                            <td>Overview</td>
                                            <td>{profileObj?.overview}</td>
                                        </tr></> : null}


                                    {/* </tbody> */}
                                </table>
                                {/* <div className='d-flex'>
                                <p>Title</p>
                                <p>canno</p>
                            </div> */}
                                {/* <tr>
                                <td>Canno</td>
                                <td>Canno</td>
                            </tr> */}
                            </div>
                        </div>
                        : <LoadingBox />}
                    {/* </div> */}
                </div>
            </div>
        </section>
    )
}
