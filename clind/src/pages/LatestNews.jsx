import React, { useEffect, useState } from 'react'
import { LastesNewsArticel } from '../component/article/LastesNewsArticel'
import { LatestNewsPost } from '../component/LatestNewsPost'
import { useLoading } from '../hook/useLoading'
import { LoadingBox } from '../component/LoadingBox'
import { blogsarr, eventsarr, eventsidearr, lastestarr, lastestsidearr } from '../arrays/latestnewarr'
import { getEvent, getNews } from '../api/serverapi'
import { useBlogs } from '../hook/useBlog'
import { useNews } from '../hook/useNews'
import { useEvents } from '../hook/useEvents'
import { useNavigate } from 'react-router-dom'

export const LatestNews = ({ title, shortdesc, cond }) => {
    const loading = useLoading();
    const [pageNumber, setPageNumber] = useState(1);
    // const [event, setEvent] = useState([]);
    // const [news, setNews] = useState([]);
    // console.log(news)
    // const news =  useNews(1,6);
    const { news, res } = useNews(pageNumber, 6);

    // console.log(res)
    const event = useEvents(pageNumber, 6);
    const navigate = useNavigate();
    // console.log("News", news)
    // console.log("Res", res)
    // console.log("Eve", event)
    let blogs = useBlogs();




    // console.log(blogs);



    // console.log(event);

    // console.log(title);
    // let titCond = title.replace(" ", "-").toLowerCase();
    // console.log(title);
    // console.error(title.replace(" ", "-").toLowerCase());
    // let url_tit = title.replace("Latest", "").replace(" ", "").toLowerCase();
    const mostPoP = () => {
        document.getElementById('sermon-tab-1').style.display = "none";
        document.getElementById('sermon-tab').style.display = "block";
        document.getElementById("most-rec").classList.remove("active");
        document.getElementById("most-pop").classList.add("active");
    }
    const mostRec = () => {
        document.getElementById("most-rec").classList.add("active");
        document.getElementById("most-pop").classList.remove("active");
        document.getElementById('sermon-tab-1').style.display = "block";
        document.getElementById('sermon-tab').style.display = "none";

    }
    // const getEventData = async () => {
    //     const res = await getEvent(1, 10);
    //     setEvent(res.data.msg);
    // }

    const getTime = () => {
        let curTime = new Date();
        // console.log(curTime.getDay());
        // console.log(curTime);
        let date = curTime.getDate();
        // let monthe = curTime.getMonth();
        // let monthe = curTime.getMonth() +1;
        // console.log(monthe);
        let month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        let m = month[curTime.getMonth()];
        // console.log(m);
        let hours = curTime.getHours();
        let mins = curTime.getMinutes();
        // console.log(hours);
        let period = "AM";
        if (hours > 11) {
            period = "PM";
            if (hours > 12) hours -= 12;
        }
        if (mins < 10) {
            mins = "0" + mins;
        }
        // console.log(hours);
        // console.log(mins);
        // console.log(period);
        // console.log(`${m} ${date} | ${hours}:${mins}${period}`);
        return `${m} ${date} | ${hours}:${mins}${period}`;


    }
    // const getNewsData = async ()=>{
    //     let res = await getNews();
    //     console.log(res)
    //     // console.log(data);
    // //    setNews(res.data.msg) 
    // }
    useEffect(() => {
        // getEventData();
        getTime();
        // getNewsData();
    }, []);
    const prevPage = () => {
        loadingFunc();
        setPageNumber(pageNumber - 1);
        navigate(`/category/news/page/${pageNumber -1}`);

    }
    let loadingFunc = () => {
        setTimeout(() => {
            loading.setLoading(true)
        }, 2000);
        loading.setLoading(false)
    }
    const btnAdd = (title)=>{
        const btn =  document.createElement("button")
        btn.textContent = "1"
        document.querySelector(".prev-next-btns").append(btn)
        // document.querySelector(".prev-next-btns").appendChild(btn)
        console.log(btn)

    }
    const nextPage = () => {
        // btnAdd();
        loadingFunc();
        
        setPageNumber(pageNumber + 1)
        // navigate("/category/news/page/2")
        navigate(`/category/news/page/${pageNumber +1}`);
        // http://localhost:5173/category/news/page/2
        // LoadingBox
        // loading()
        // pageNumber++;
        // if(res.)
        // console.log(res)
        // if(res.curPage){
            // setPageNumber(pageNumber + 1)
        // }
        // setPageNumber(++1)
        // console.log(pageNumber)

    }
    return loading.loading ? <>
        {cond ? <div className="flter-sermon">
            <div className="filter-inner">
                <form onsubmit="sermonFilter()" method="get">
                    <div className="filter-box">
                        <i className="fas fa-calendar-days"></i>
                        <select>
                            <option value="speacker">Month</option>
                            <option value="all">All</option>
                            <option value="ps-munner">May</option>
                            <option value="ps-aric">Ocotober</option>
                            <option value="ps-javed">January</option>
                            <option value="ps-javed">June</option>

                        </select>
                    </div>
                    <div className="filter-box">
                        <i className="fas fa-calendar"></i>
                        <select>
                            <option value="topic">Year</option>
                            <option value="all">All</option>
                            <option value="calling">2025</option>
                            <option value="christan-living">2016</option>
                        </select>
                    </div>
                    <div className="filter-box">
                        <i className="fas fa-folder"></i>
                        <select>
                            <option value="book">Category</option>
                            <option value="all">All</option>
                            <option value="1-corinthians">Fellowship</option>
                            <option value="james">Fund Raising</option>
                            <option value="psalms">Live Stream</option>
                            <option value="psalms">Meeting</option>
                            <option value="psalms">Missions</option>
                            <option value="psalms">Services</option>
                            <option value="psalms">Soul Winning</option>
                            <option value="psalms">WorkShop</option>

                        </select>
                    </div>
                    <div className="filter-box">
                        <i className="fa fa-sort" aria-hidden="true"></i>
                        <select>
                            <option value="series">Upcomings Events</option>
                            <option value="all">Past Events</option>
                        </select>
                    </div>
                    <button type="submit" class="btn-mail-box btnfilterwid">Filter</button>
                </form>
            </div>
        </div> : null}
        <section className="discover-section my-5">
            {/* <section className="container my-5"> */}
            {/* <div> */}
            <div className="sermon-bars">
                <div className="serartmount serartmount-col-one">
                    <div className="home-staff-link">
                        <ul>
                            <li><a href="#" className='active'>Home</a></li>
                            <i className="fa-sharp fa-solid fa-chevron-right"></i>
                            <li><a href="#">{title}</a></li>
                        </ul>
                        <h3 className="sermon-heading pb-3">{title}</h3>
                        <p className="py-3 ps-3 short-title">{shortdesc}</p>
                    </div>
                    {/* <div className=''> */}
                    <div className="index-wrapper">
                        <div className="news-content">
                        {/* <h1>8:00 AM – 5:00 PM </h1>  */}
                            {cond ? event.map(val => <LastesNewsArticel key={val.id} title={val.name} img={val.image} commnet={val.comment} desc={val.description} view={val.view}
                                writer={val.author} startTime={val.startTime} cond={cond} week={val.week} date={val.update} endTime={val.endTime} />)
                                : title === "Latest News" ? news.map(val => <LastesNewsArticel key={val._id} title={val.name} img={val.image} commnet={'0'} desc={val.description} view={'0'} writer={val.author} date={val.update} titsm={'title'} />)
                                    : title === "Blog Articles" ? blogs.map(val => <LastesNewsArticel key={val._id} title={val.name} img={val.image} commnet={val.comment} desc={val.description} view={0} writer={val.author} date={val.update} titsm={'title'} />) : null}
                        </div>
                    </div>
                    {/* </div> */}
                </div>
                <div className="sidebar-wrapper-outer">
                    <div className="widget-area-right">
                        <aside id="carbon_fields_wise_subside_widget-5">
                            <div className="widget-titlle">
                                <h2 className="">SUBSCRIBE TO MOUNT OLIVE</h2>
                            </div>
                            <div className="subscribe-box">
                                <span>Get updated from the latest posts straight to your mailbox!</span>
                                <form action="#" method="post">
                                    <div className="mb-3">
                                        <input type="email" placeholder="Enter Email Address" className="form-controls"
                                            id="" name="sub-email" />
                                    </div>
                                    <button type="submit" className="btn-mail-box">Submit</button>
                                </form>
                            </div>
                        </aside>
                        <aside className="newevents-list position-stickysasa">
                            {cond ? <h4 className=''>Next Events</h4> :
                                <div className="event-title d-flex justify-content-between">
                                    <a href="#" className="active" id="most-pop" onClick={mostPoP}>Most Popular</a>
                                    <a href="#" className="" id="most-rec" onClick={mostRec}>Most Recent</a>
                                </div>}
                            <div className="custom-post sermon-post" id="sermon-tab">
                                {cond ? event.map(val => <LatestNewsPost key={val._id} img={val.image} title={val.name} date={val.update} />) : news.slice(0, 4).map(val => <LatestNewsPost key={val._id} img={val.image} title={val.name} date={val.update} />)}
                            </div>
                            <div className="custom-post sermon-post" id="sermon-tab-1">
                                {news.slice(0, 4).map(val => <LatestNewsPost key={val._id} img={val.image} title={val.name} date={val.update} />)}
                            </div>

                        </aside>
                    </div>
                </div>

            </div>
            <div className="prev-next-btns my-5">
                {/* {res.curPahe > 1 ? */}
                {pageNumber > 1 ?
                    <button className='btn-next btn-prev' onClick={prevPage}>Prevest</button>
                    : null}
                {/* <button className='btn-next btn-prev' onClick={prevPage}>Prevest</button> */}
                {/* <button className='btn-next btn-prev' onClick={prevPage}>Prevest</button> */}

                <button className="active">{pageNumber}</button>
                
                {/* <button className='active'>1</button>
                <button>2</button> */}
                
                {res.curPage < res.totalPages ? 
                <button onClick={nextPage} className='btn-next'><span>NEXT</span></button>
                 : null}
                {/* <button onClick={nextPage} className='btn-next'><span>Prevest</span></button> */}
                {/* <button><span>NEXT</span></button> */}
            </div>
            {/* </div> */}
        </section></> : <LoadingBox />
}
