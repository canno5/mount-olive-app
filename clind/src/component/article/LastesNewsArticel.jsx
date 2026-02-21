import React, { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { TfiReload } from "react-icons/tfi";
export const LastesNewsArticel = ({ title, commnet, view, desc, writer, img, date, cond, week, titsm, startTime, endTime }) => {
// export const LastesNewsArticel = ({ title, commnet, view, desc, writer, img, date, cond,  }) => {
    // console.log(titsm);
    const [time, setTime] = useState();

    // console.warn(titsm.replace(" ", '-').toLowerCase().replace("latest", ""));
    // console.warn(titsm.toLowerCase().replace("latest", "").replace(" ", ""));
    // let url = titsm.toLowerCase().replace("latest", "").replace(" ", "");
    // let titsm =  "";
    let url;
    // cond ? null : url = titsm.toLowerCase().replace(" ", "-");
    cond ? null : url = title.toLowerCase().replace(" ", "-");
    // console.log(url);

    // let url = 'blog';
    // if(titsm != null){
    //     let url = titsm.toLowerCase().replace(" ", "-");
    // }
    // console.error(url);
    // let data = "date";
    // console.log(data.slice(3,4))
    // console.log(date.slice(5,7));
    // console.log(date.slice(8,10));
    // console.log(data.substring(3,4));
    // console.log(data.startsWith());
    // console.warn(titsm.replace(" ", '-').toLowerCase());
    let titleSm = title.replaceAll(" ", "-").toLowerCase();
    // let titleSm = title.replaceAll(" ", "-").toLowerCase();
    // console.warn(titleSm);
    // console.log(startTime);
    // console.log(startTime.slice(0,2));
    const getTime = () => {
        // console.log(date);
        // console.log(startTime);
        if (startTime != null) {
            let hour = startTime.slice(0, 2);
            let mins = startTime.slice(3, 5);
            // console.log(mins);
            let period = "AM";
            if (hour > 11) {
                period = "PM"
                if (hour > 12) {
                    hour -= 12;
                    hour = "0" + hour;
                };
            }
            console.log(hour + ":" + mins + period);
        }
        // let currentTime = startTime.slice(0,2);
        // let period = "AM";
        // if (currentTime > 11) {
        //     period = "PM"
        //     if (currentTime > 12) currentTime -=12;
        // }
        // console.log(startTime);
    }

    useEffect(() => {
        getTime();
    }, [])
    return (
        <>
            {/* <div className="index-divider mt-4"> */}
            <div className="index-divider news-event">
                <article id="post-45"
                    className="post-45 post type-post statu-published format-standard has-post-thumnail">
                    {/* {cond ? <figure>
                        <img src='images/bgblog.jpeg' alt="" />
                        <div className="main_date-img">
                            <div className="date-box">
                                <p className="date-eve">06</p>
                                <p className="month-eve">Mar</p>
                                <p className="sice-eve">2024</p>
                            </div>
                        </div>
                    </figure> :  }*/}
                    <div className="home-index-thumbanail position-relative">
                        <a href="#" className="">
                            <img src={`/images/${!img  ? "default_placeholder.png" : img }`} alt="" loading="lazy" style={cond ? { border: 0 } : { border: "7px solid #333232" }} />
                            {cond ? <div className="main_date-img">
                                <div className="date-box">
                                    <p className="date-eve">{date.slice(8, 10)}</p>
                                    <p className="month-eve">{date.slice(5, 7) ?? "Mar"}</p>
                                    <p className="sice-eve">{date.slice(0, 4)}</p>
                                </div>
                            </div> : null}
                        </a>
                    </div>
                    <div className="title-content-index">
                        <div className="entry-header-index">
                            <h2 className="entry-title-index nav-item"><a href="" rel="bookmark">{title}</a>
                            </h2>
                        </div>
                        <div className="entry-meta-index">
                            <span className="posted-on">
                                {/* <span className="screen-reader-text">{date}</span> */}
                                <span className="screen-reader-text">{startTime}</span>
                                <time className="entry-date published update"
                                    dateTime="2016-09-03T12:48:03+08:00"></time>
                            </span>
                            <span className="mom-ctc-meta ctc-arch">
                                <span className="byline">
                                    &nbsp;—BY
                                    <span className="author vcard">
                                        <a href="" className="">
                                            {writer}
                                        </a>
                                    </span>
                                    {/* {cond ? <span className="mx-2 text-uppercase"><i className="fa-solid fa-arrows-rotate me-1"></i>{week}</span> : null} */}
                                </span>

                                {cond ? <span className="mx-2 text-uppercase"><i className="fa-solid fa-arrows-rotate me-1"></i>{week}</span> : null}
                                <span className="mx-2"><i className="fa-regular fa-eye me-1"></i>{view}</span>
                                <span className="comment-only">
                                    <i className="fa-regular fa-comment"></i>
                                    &nbsp;
                                    <a href="">{commnet}</a>
                                </span>
                            </span>
                        </div>
                        <div className="entry-content-index">
                            <p>{desc?.substring(0, 171)}...</p>
                            {cond ? <div className="get-locate mt-4">
                                <a href="https://www.google.com/maps/place/Mount+Olive+Ministries+of+Pakistan/@24.8233715,67.1497025,17z/data=!3m1!4b1!4m6!3m5!1s0x3eb33b3b4ba92c59:0xa28422209a3f596d!8m2!3d24.8233667!4d67.1522774!16s%2Fg%2F11lq0g3h9v?entry=ttu&g_ep=EgoyMDI0MTIwNC4wIKXMDSoASAFQAw%3D%3D"
                                    target="_blank" className="text-uppercase"><i className="fa-solid fa-location-arrow pe-1"></i>Get
                                    directions</a>
                                <a href={'/events/' + titleSm} className="bg-none"> View Details</a>
                                {/* titsm.replace(" ", '-').toLowerCase() */}
                            </div> : <NavLink to={"/" + url + "/" + titleSm} className="read-more nav-link">Read More</NavLink>}
                        </div>
                    </div>
                </article>
                {/* <hr style={{color:"#777"}}/> */}
                {/* <span className='index-divider-line'></span> */}
                {/* <div className="index-divider-line"></div> */}
            </div>
        </>
    )
}
