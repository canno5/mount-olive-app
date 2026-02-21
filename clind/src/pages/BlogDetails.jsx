import React, { useEffect, useState } from 'react'
import { blogsarr, eventsarr, eventsidearr, lastestarr, lastestsidearr } from '../arrays/latestnewarr'
import { LatestNewsPost } from '../component/LatestNewsPost'
import { Outlet, useLocation, useParams } from 'react-router-dom'
import { NewsEventArticle } from '../component/article/NewsEventArticle'
import { Sermon_Article } from '../component/article/Sermon_Article'
import { morEventArr } from '../arrays/event-api'
import { LoadingBox } from '../component/LoadingBox'
import { useLoading } from '../hook/useLoading'

export const BlogDetails = ({ title }) => {
    // console.error(title);
    // const location = useLocation();
    const { id, news } = useParams();
    const [obj, setObj] = useState({});
    // console.warn(news);
    const loading = useLoading();
    let titleSm = news.toUpperCase().replace("-", " ");
    // console.log(titleSm);
    // console.log(location.pathname);

    // console.log(location.pathname);
    // console.log(window.location.pathname);
    // console.warn(news);
    // let titles = id;
    // console.log(titles.replaceAll("-", " ").charAt(0).toLowerCase());
    // console.log(titles.replaceAll("-", " ").replace(" ", ""));
    useEffect(() => {
        if (news === "latest-news") {
            setObj(...lastestarr.filter(val => val.title.replaceAll(" ", "-").toLowerCase() === id));
        } else if (news === "blog-articles") {
            setObj(...blogsarr.filter(val => val.title.replaceAll(" ", "-").toLowerCase() === id));

        }
        else if (news === "events") {
            setObj(...eventsarr.filter(val => val.title.replaceAll(" ", "-").toLowerCase() === id));
        }
    }, []);
    // });
    // },[id]);
    // }, [lastestarr]);
    // console.log(obj);
    // let item = lastestarr.filter(val=> val.title.replaceAll(" ", "-").toLowerCase() === id);
    // console.log(location.pathname);
    // console.log(item);

    const serciveSec = () => {
        document.getElementById('service-main').style.display = 'block';
        document.getElementById('service-main').ariaHidden = true;

        document.getElementById('desrip-main').style.display = 'none'
        document.getElementById('desrip-main').ariaHidden = false
        document.getElementById('main-locate-service').classList.add('active');
        document.getElementById('main-locate-descip').classList.remove('active');
    }
    const descipSec = () => {
        document.getElementById('service-main').style.display = 'none';
        document.getElementById('service-main').ariaHidden = false;

        document.getElementById('desrip-main').style.display = 'block';
        document.getElementById('desrip-main').ariaHidden = true;
        document.getElementById('main-locate-service').classList.remove('active');
        document.getElementById('main-locate-descip').classList.add('active');
    }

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
    return (

        loading ?
            <section className="discover-section locations-headers my-5">
                {/* <section className="container locations-headers my-5"> */}
                <div className="content-wrapper-outer">
                    <div className="content-wrapper">
                        {/* <div className="home-staff-link locate-p0 pb-0"> */}
                        <div className="home-staff-link">
                            <ul className='mb-3'>
                                <li><a href="#" className="active">Home</a></li>
                                <i className="fa-sharp fa-solid fa-chevron-right"></i>
                                {/* <li><a href="#">Blog Articles</a></li> */}
                                {/* <li><a href="#">{news.toUpperCase()} Articles</a></li> */}
                                <li><a href="#">{titleSm}</a></li>
                                <i className="fa-sharp fa-solid fa-chevron-right"></i>
                                <li><a href="#">{obj.title}</a></li>
                            </ul>
                            <div className='sm-header-heading'>
                                <h3 className="border-0 w-100">{obj.title}</h3>
                                {/* <p className='py-0 my-2'>{news.toUpperCase()} Articles</p> */}
                                <p className='py-0 my-2'>{titleSm}</p>
                            </div>
                            <div className="entry-meta-index pb-0">
                                <span className="posted-on">
                                    <span className="screen-reader-text">{obj.date + '.' + " Updated "+ obj.date}</span>
                                    <time className="entry-date published update" datetime="2016-09-03T12:48:03+08:00"></time>
                                </span>
                                <span className="mom-ctc-meta ctc-arch">
                                    <span className="byline">
                                        &nbsp;—BY
                                        <span className="author vcard">
                                            <a href="" className="pe-3">
                                                {obj.writer}
                                            </a>
                                        </span>
                                    </span>
                                    <span className="mx-2"><i className="fa-regular fa-eye me-1"></i>{obj.view}</span>
                                    {/* 2.43K */}
                                    <span className="comment-only">
                                        <i className="fa-regular fa-comment"></i>
                                        &nbsp;
                                        <a href="" data-scroll="">{obj.comment}</a>
                                    </span>
                                </span>
                            </div>
                        </div>
                        <div className="locations">
                            <div className="link-icon w-100 d-flex lh-base">
                                <a href="#" className="fac-sha text-decoration-none"><i
                                    className="fa-brands fa-facebook-f"></i>Shared
                                    on Facebook</a>
                                <a href="#" className="twi-sha text-decoration-none"><i
                                    className="fa-brands fa-twitter"></i>Tweet
                                    on Twitter</a>
                                <a href="#" className="lin-sha text-decoration-none"><i
                                    className="fa-brands fa-linkedin-in"></i></a>
                                <a href="#" className="pin-sha text-decoration-none"><i
                                    className="fa-brands fa-pinterest"></i></a>
                                <a href="#" className="env-sha text-decoration-none"><i
                                    className="fa-solid fa-envelope"></i></a>
                            </div>
                        </div>
                        <div className="single-post">
                            <a href="£" target="_blank"><img
                                src={obj.img} alt="" /></a>
                            <div className="my-5">
                                <div className="tab-content tab-gallery">
                                    <div id="service-main" aria-labelledby="ui-id-1" role="tabpanel" aria-hidden="false"
                                        className="ui-tabs-panel ui-corner-bottom ui-wiget-content">
                                        <div className="thumbnail-main w-100 mb-5">
                                            <img src="images/bgblog.jpeg" alt="" />
                                        </div>
                                    </div>
                                    <div id="desrip-main" aria-labelledby="ui-id-1" role="tabpanel" aria-hidden="true"
                                        className="ui-tabs-panel ui-corner-bottom ui-wiget-content">
                                        <article className='history-sec'>
                                            <p className="">
                                                <a href=""><img
                                                    src="https://www.probewise.com/demo/wise-church/wp-content/uploads/2016/09/coffee-fellowship.jpg"
                                                    alt="" /></a>
                                                "Manyss people would ask why WordPress is the best content management
                                                platform for a
                                                blog/site. But there is no need to ask that question because in reality, WordPress
                                                is the best
                                                content management software for all niche. Back to our topic, why would you choose
                                                WordPress? It is
                                                because free, flexible, dynamic, many themes to choose from and so on. There’s a lot
                                                more to say
                                                about WordPress but we should direct it to the point. WordPress in two words is free
                                                and powerful.
                                                It is free as freedom, and it is powerful with different features you can choose
                                                from. Features
                                                which is very useful for your site and will suffice your needs."</p>
                                            <p className="text-end">Before we begin let us look to its elements. You should know how
                                                it looks like
                                                in terms of typography and its site elements. The right thing to do is to consider its
                                                headings, text ali
                                                gnment, blockquote, tabular design and so on. And by the way, this is a paragraph that is in
                                                right order,
                                                meaning it is positioned right. Next thing that you should see is its headings.</p>
                                            <p className="text-center">
                                                Headings should be nicely be designed which users can see that it is appropriate to its
                                                paragraph and will
                                                not look messy. In the example below you should see this theme’s heading from H1 to H6 as
                                                well as its
                                                preformatted styling. And by the way, this paragraph is aligned center as you can see to it.
                                            </p>
                                        </article>
                                        {news === "blog-articles" || news === "latest-news" ? 
                                        <article className='history-sec mt-5'>
                                            <p style={{ lineBreak: "anywhere" }}>
                                                <a href="" className="float-end me-0 image-marg"><img
                                                    src="https://www.probewise.com/demo/wise-church/wp-content/uploads/2016/09/coffee-fellowship.jpg"
                                                    alt="" /></a>
                                                "Manyss people would ask why WordPress is the best content management
                                                platform for a
                                                blog/site. But there is no need to ask that question because in reality, WordPress
                                                is the best
                                                content management software for all niche. Back to our topic, why would you choose
                                                WordPress? It is
                                                because free, flexible, dynamic, many themes to choose from and so on. There’s a lot
                                                more to say
                                                about WordPress but we should direct it to the point. WordPress in two words is free
                                                and powerful.
                                                It is free as freedom, and it is powerful with different features you can choose
                                                from. Features
                                                which is very useful for your site and will suffice your needs?
                                                which is very useful for your site and will suffice your needs."
                                            </p>
                                        </article> : null
                                        }
                                        
                                        {/* {window.location.pathname === "/blog-detail" ? */}
                                        {/* {location.pathname === "/blog-detail" ? */}
                                        {/* {news === "blog-articles" ?
                                            <article>
                                                <div className="history-sec">
                                                    <a href=""><img
                                                        src="https://www.probewise.com/demo/wise-church/wp-content/uploads/2016/09/coffee-fellowship.jpg"
                                                        alt="" /></a>
                                                    <p className="border-0 p-0 pe-4 fs-6">Image are meant to be attractive to the visitors because it
                                                        gives visitors
                                                        an idea about the article content of your blog or page. It should be on its proper
                                                        alignments and
                                                        not to destruct the contents of the paragraph so that it is on its standard. The
                                                        following images
                                                        are styling based on its alignment for the contents of the paragraph. It should look
                                                        well as you can
                                                        see below. Other images also has its label or description to find a brief
                                                        information about it. You
                                                        should see that the image is aligned on the right. Its says that it is all about
                                                        blueberry
                                                        harvesting which is one of the healthiest fruit you could eat. Why? It is because
                                                        blueberries helps
                                                        lower the total amount of cholesterol in the blood and decrease the risk of heart
                                                        disease. Eat
                                                        blueberries, and stay healthy.</p>

                                                </div>
                                            </article> : null} */}
                                    </div>
                                </div>
                            </div>
                            {/* {window.location.pathname === "/blog-detail" ? */}
                            {/* {location.pathname === "/blog-detail" ? */}
                            {news === "blog-articles" ?
                                <div className="keyword-post mb-5">
                                    <a href="#" className="fs-6 bg-light">blog</a>
                                    <a href="#" className="fs-6 bg-light">discipline</a>
                                    <a href="#" className="fs-6 bg-light">family</a>
                                    <a href="#" className="fs-6 bg-light">testimony</a>
                                    <a href="#" className="fs-6 bg-light">youth</a>
                                </div> : news === "latest-news" ? <div className="keyword-post mb-5">
                                    <a href="#" className="fs-6 bg-light">church</a>
                                    <a href="#" className="fs-6 bg-light">giving</a>
                                    <a href="#" className="fs-6 bg-light">news</a>
                                </div> : null}
        
                            <div className="relate-ser-par">
                                <div className="locations">
                                    <div className="link-icon w-100 d-flex lh-base">
                                        <a href="#" className="fac-sha text-decoration-none"><i
                                            className="fa-brands fa-facebook-f"></i>Shared
                                            on Facebook</a>
                                        <a href="#" className="twi-sha text-decoration-none"><i
                                            className="fa-brands fa-twitter"></i>Tweet
                                            on Twitter</a>
                                        <a href="#" className="lin-sha text-decoration-none"><i
                                            className="fa-brands fa-linkedin-in"></i></a>
                                        <a href="#" className="pin-sha text-decoration-none"><i
                                            className="fa-brands fa-pinterest"></i></a>
                                        <a href="#" className="env-sha text-decoration-none"><i
                                            className="fa-solid fa-envelope"></i></a>
                                    </div>
                                </div>
                                <div className="prev-nextbox">
                                    <div className="prev-sermon">
                                        <p>Previous Post</p>
                                        <a href="#">The Call to Remember God</a>
                                    </div>
                                    <div className="prev-sermon next-sermon">
                                        <p>Next Post</p>
                                        <a href="#">The Call to Remember God</a>
                                    </div>
                                </div>
                                <div className="relate-sermon mount-pssrductsssssss news-event">
                                    <h4 className=''>{title + " " + titleSm}</h4>
                                    {/* {location.pathname === '/blog-detail' ? */}
                                    <div className="row mt-auto gy-4">
                                        {news === "latest-news" || news === "blog-articles" ? lastestarr.map(val => <Sermon_Article key={val.id} title={val.title} img={val.img} />) : 
                                        eventsarr.map(val=><NewsEventArticle key={val.id} img={val.img} title={val.title} date={val.date} time={val.time} sons={val.son} month={val.mon} />
                                        )}
                                    </div>
                                </div>
                                <div className="discussion-box mt-5 bg-light">
                                    <div className="child-discussion">
                                        <h5>Join the Discussion</h5>
                                        <p>Your email address will not be published. Required fields are marked <span>*</span>
                                        </p>
                                        <form action="" method="post">
                                            <textarea className='' name="message" id="message" cols="" rows="8"
                                                placeholder="Your comment here *"></textarea>
                                            <div className="flex-box">
                                                <input type="text" name="" id="" placeholder="Your name here *" />
                                                <input type="email" placeholder="Your email here *" />
                                                <input type="text" name="" id="" placeholder="Your website here" />
                                            </div>
                                            <button type="submit" className="btn-commt">Post Comment</button>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* {console.log(news)}; */}
                    {/* {location.pathname === news ? */}
                    {/* {location.pathname === "/latest-news" ? */}
                    {/* {location.pathname === "/blog-detail" ? */}
                    {news === "latest-news" || news === "blog-articles" ?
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
                                <aside className="newevents-list position-sticky">
                                    <div className="event-title d-flex justify-content-between">
                                        <a href="#" className="active" id="most-pop" onClick={mostPoP}>Most Popular</a>
                                        <a href="#" className="" id="most-rec" onClick={mostRec}>Most Recent</a>
                                    </div>
                                    <div className="custom-post sermon-post" id="sermon-tab">
                                        {lastestsidearr.map(val => <LatestNewsPost key={val.id} img={val.img} title={val.title} date={val.date} />)}
                                    </div>
                                    <div className="custom-post sermon-post" id="sermon-tab-1">
                                        {lastestsidearr.map(val => <LatestNewsPost key={val.id} img={val.img} title={val.title} date={val.date} />)}
                                    </div>
                                </aside>
                            </div>
                        </div> : <div className="sidebar-wrapper-outer">
                            <div className="widget-area-right">
                                <aside id="carbon_fields_wise_subside_widget-5">
                                    <div className="widget-titlle">
                                        <h2 className="">SUBSCRIBE TO PROBEWISE</h2>
                                    </div>
                                    <div className="subscribe-box">
                                        <span>Get updated from the latest posts straight to your mailbox!</span>
                                        <form action="" method="post">
                                            <div className="mb-3">
                                                <input type="email" placeholder="Enter Email Address" className="form-controls" id=""
                                                    name="sub-email" />
                                            </div>
                                            <button type="submit" className="btn-mail-box">Submit</button>
                                        </form>
                                    </div>
                                </aside>
                                <aside className="newevents-list position-sticky">
                                    <div className="event-title">
                                        <h3 className="fs-5">NEXT EVENTS</h3>
                                    </div>
                                    <div className="custom-post">
                                        {eventsidearr.map(val =>
                                            <ul style={{ borderBottom: "1px solid #ccc" }}>
                                                <li>
                                                    <a href="#">
                                                        <span><img src={val.img} alt="" width="88" height="53" /></span>
                                                        <div className="uri-popular">
                                                            <h4 className="text-dark">{val.title}</h4>
                                                            <span className="entry-meta-popular">
                                                                <span className="posted-on">
                                                                    {val.date}
                                                                </span>
                                                            </span>
                                                        </div>
                                                    </a>
                                                </li>
                                            </ul>)}
                                    </div>
                                </aside>
                            </div>
                        </div>}
                </div>
            </section> : <LoadingBox />
    )
}