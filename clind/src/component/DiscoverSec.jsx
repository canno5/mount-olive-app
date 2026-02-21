import { Tab_one } from './Tab_one'
import { LastesNewsArticel } from '../component/article/LastesNewsArticel';
import { lastestarr } from '../arrays/latestnewarr';
import { Gallery_Tab } from './Gallery_Tab';
import { useEffect, useState } from 'react';
import { useEvents } from '../hook/useEvents';
export const DiscoverSec = () => {
    let tabNav = document.querySelectorAll('.tab-item');
    let tabContent = document.querySelectorAll('.ui-tabs-panel');
    const manualNav = (i) => {
        tabNav.forEach(val => {
            val.classList.remove('active');
            // val.classList.add('active');
        });
        tabContent.forEach(val => {
            val.classList.remove('active');
            val.ariaHidden = false;
        });
        // tabNav[i].classList.remove('active');
        tabNav[i].classList.add('active');
        tabContent[i].classList.add('active');
        tabContent[i].ariaHidden = true;
    }

    tabNav.forEach((val, i) => {
        val.addEventListener('click', () => {
            manualNav(i)
        });
    });
    let month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    // let date = new Date();
    // console.log(date.getHours());
    // console.log(date.getTimezoneOffset());
    // console.log(date.getTime()*12/60);

    const events = useEvents();
    // console.log(events[0].update);
    // events.map((val=>{
    //     let {startTime} = val;
    //     if(startTime > 12){
    //         startTime++
    //     }
    //     // console.log(startTime);
    // }))

    // let times = {}
    // let starTime = events[2]?.starTime
    // // let {startTime, endTime} = events[0].sta
    // if(starTime > 12){
    //     console.log(starTime +"Y");
    //     // startTime+ "PM"
    //     // startTime+ "PM"
    // }
    // console.log(startTime);

    // console.log(data);


    // let getNewsData = async () => {
    //     let res = await getNews(1, 50);
    //     setNews(res.data.msg);
    // }
    // console.log(news);

    // console.log(news);
    useEffect(() => {
        // getNewsData();
    }, []);

    return (
        <section className="discover-section mb-5">
            <h2 className="text-center">DISCOVER MORE</h2>
            <div className="tab-default ui-tab ui-corner-all ui-wiget ui-wiget-content">
                <div className="mom-nav ctc-home-tabs">
                    <div className="tab-items">
                        <div className='post-box'>
                            <ul className='tab-nav'>
                                <li className="nav-item">
                                    <a className="nav-link tab-item active" aria-current="page" href="#tab_1">News</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link tab-item" href="#tab_2">Blog</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link tab-item" href="#tab_3">Minitries</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link tab-item" href="#tab_4">Galleries</a>
                                </li>
                            </ul>
                            <div className="tab-content">
                                <Tab_one id="tab_1" btnTitle="More News" cls="active" />
                                <Tab_one id="tab_2" btnTitle="More Blogs" cond={true} />
                                <Gallery_Tab btnTitle="More Ministries" />
                                <Gallery_Tab btnTitle="More Galleries" />

                            </div>
                        </div>
                        <aside className=''>
                            <div className="news-event">
                                <button className="btn-comeevent mb-3 w-100">Up coming eventss
                                </button>
                                <figure>
                                    <img src='/images/default_placeholder.png' alt="" style={{ height: '280px' }} />
                                    <div className="main_date-img">
                                        <div className="date-box">
                                            <p className="date-eve">06</p>
                                            <p className="month-eve">Mar</p>
                                            <p className="sice-eve">2024</p>
                                        </div>
                                    </div>
                                </figure>
                                <div>
                                    <h4>Summer Music Training Tutorials</h4>
                                    <a className="time-btn"><i className="fa-regular fa-clock"></i> 8:00 AM – 9:00 AM </a>
                                    <a className="time-btn"><i className="fa-solid fa-arrows-rotate"></i> Montly</a>
                                </div>
                                <div className="get-locate">
                                    <a href="https://www.google.com/maps/place/Mount+Olive+Ministries+of+Pakistan/@24.8233715,67.1497025,17z/data=!3m1!4b1!4m6!3m5!1s0x3eb33b3b4ba92c59:0xa28422209a3f596d!8m2!3d24.8233667!4d67.1522774!16s%2Fg%2F11lq0g3h9v?entry=ttu&g_ep=EgoyMDI0MTIwNC4wIKXMDSoASAFQAw%3D%3D"
                                        target="_blank" className="text-uppercase"><i className="fa-solid fa-location-arrow pe-1"></i>Get
                                        directions</a>
                                    <a href='event-detail' className="bg-none"> View Details</a>
                                </div>
                                {events.map(val => <div className="main-date-pry-box">
                                    <div className="date-box">
                                        {/* update */}
                                        <p className="date-eve">{val.update.substring(8, 10)}</p>
                                        <p className="month-eve">{val.update.substring(5, 7)}</p>
                                        <p className="sice-eve">{val.update.substring(0, 4)}</p>
                                    </div>
                                    <div className="pray-box">
                                        <p>{val.name}</p>
                                        {/* <a className="time-btn"><i className="fa-regular fa-clock"></i> 8:00 AM – 9:00 AM</a> */}
                                        <a className="time-btn"><i className="fa-regular fa-clock"></i>{val.startTime} - {val.endTime}</a>
                                    </div>
                                </div>)}

                                {/* <div className="main-date-pry-box">
                                    <div className="date-box">
                                        <p className="date-eve">06</p>
                                        <p className="month-eve">Mar</p>
                                        <p className="sice-eve">2024</p>
                                    </div>
                                    <div className="pray-box">
                                        <p>Wednesday Prayer Meeting</p>
                                        <a className="time-btn"><i className="fa-regular fa-clock"></i> 8:00 AM – 9:00 AM
                                        </a>
                                    </div>
                                </div>
                                <div className="main-date-pry-box">
                                    <div className="date-box">
                                        <p className="date-eve">06</p>
                                        <p className="month-eve">Mar</p>
                                        <p className="sice-eve">2024</p>
                                    </div>
                                    <div className="pray-box">
                                        <p>Wednesday Prayer Meeting</p>
                                        <a className="time-btn"><i className="fa-regular fa-clock"></i> 8:00 AM – 9:00 AM
                                        </a>
                                    </div>
                                </div>
                                <div className="main-date-pry-box">
                                    <div className="date-box">
                                        <p className="date-eve">06</p>
                                        <p className="month-eve">Mar</p>
                                        <p className="sice-eve">2024</p>
                                    </div>
                                    <div className="pray-box">
                                        <p>Wednesday Prayer Meeting</p>
                                        <a className="time-btn"><i className="fa-regular fa-clock"></i> 8:00 AM – 9:00 AM
                                        </a>
                                    </div>
                                </div> */}
                                <div className="gal-btn">
                                    <a href="#" className="nav-link">More
                                        Events</a>
                                </div>
                            </div>
                        </aside>
                    </div>
                </div>
            </div>
        </section>
    )
}