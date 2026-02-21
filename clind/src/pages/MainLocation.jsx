import React from 'react'
import { useLoading } from '../hook/useLoading';
import { LoadingBox } from '../component/LoadingBox';

export const MainLocation = () => {

    const loading = useLoading();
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
    return (
        loading ?
            <section className="discover-section locations-header my-5">
                <div className="content-wrapper-outer">
                    <div className="content-wrapper">
                        <div className="home-staff-link locate-p0 pb-0">
                            <ul>
                                <li><a href="#" className="active">Home</a></li>
                                <i className="fa-sharp fa-solid fa-chevron-right"></i>
                                <li><a href="#">Location</a></li>
                                <i className="fa-sharp fa-solid fa-chevron-right"></i>
                                <li><a href="#">MOM Main Location</a></li>
                            </ul>
                            <h3 className="border-0">Mount Olive Ministries Main Location</h3>
                            <p className="main-locate-adrs bordesr-0 my-2">Mount Olive Ministries of Pakistan, House# 334,Street
                                #
                                14,
                                Christian colony, sarfraz town Korangi 3.1, 2, Mustafa Taj Colony Sector 43 A Korangi, Karachi,
                                Karachi
                                City, Sindh 74900, Pakistan.</p>
                            <div>
                                {/* <span className="ph-info">+923131054932</span> */}
                                <a href="" className="ph-info">+923131054932</a>
                                <a href="" className="locate-email">mount-info@gmail.com</a>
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
                            <a href="https://maps.app.goo.gl/nAn9AJDumPuapFNC7" target="_blank"><img
                                src="images/mounmain_locat.JPG" alt="" /></a>
                            <ul className="tab-nav justify-content-end mt-3" >
                                <li className="nav-item">
                                    <a className="nav-link" aria-current="page" href="#service-main" onclick="serciveSec()"
                                        id="main-locate-service" onClick={serciveSec}>Services</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link active" href="#desrip-main" onclick="descipSec()"
                                        id="main-locate-descip" onClick={descipSec}>Description</a>
                                </li>
                            </ul>
                            <div className="tab-content tab-gallery">
                                <div id="service-main" aria-labelledby="ui-id-1" role="tabpanel" aria-hidden="false"
                                    className="ui-tabs-panel ui-corner-bottom ui-wiget-content">
                                    <div className="row">
                                        <div className="col-7">
                                            <div className="thumbnail-main">
                                                <img src="images/bgblog.jpeg" alt="" />
                                            </div>
                                        </div>
                                        <div className="col-5">
                                            <div className="main-widget">
                                                <p className="ser-tim">SERVICE TIMES</p>
                                                <p className="mt-2">Sunday School 8:30 - 9:30 AM</p>
                                                <p>Sunday Worship 10:00 -12:00</p>
                                                <p>Wednesday 8:00 - 9:00 PM</p>
                                                <a href="#" className="nav-link text-uppercase">Get Diretion</a>
                                            </div>
                                        </div>

                                    </div>
                                </div>
                                <div id="desrip-main" aria-labelledby="ui-id-1" role="tabpanel" aria-hidden="true"
                                    className="ui-tabs-panel ui-corner-bottom ui-wiget-content">
                                    <div className="cm-description">
                                        <p>Many people would ask why WordPress is the best content management platform for a
                                            blog/site. But there is no need to ask that question because in reality,
                                            WordPress
                                            is
                                            the best content management software for all niche. Back to our topic, why would
                                            you
                                            choose WordPress? It is because free, flexible, dynamic, many themes to choose
                                            from
                                            and
                                            so on. There’s a lot more to say about WordPress but we should direct it to the
                                            point.
                                            WordPress in two words is free and powerful. It is free as freedom, and it is
                                            powerful
                                            with different features you can choose from. Features which is very useful for
                                            your
                                            site
                                            and will suffice your needs.</p>
                                    </div>
                                    <div id="galleris-1" className="gallries">
                                        <figure className="gallery-item">
                                            <a href="" className="gallery-icon lanscape"><img src="images/bgblog.jpeg" alt="" /></a>
                                        </figure>
                                        <figure className="gallery-item">
                                            <a href="" className="gallery-icon lanscape"><img src="images/bgblog.jpeg" alt="" /></a>
                                        </figure>
                                        <figure className="gallery-item">
                                            <a href="" className="gallery-icon lanscape"><img src="images/bgblog.jpeg" alt="" /></a>
                                        </figure>
                                        <figure className="gallery-item">
                                            <a href="" className="gallery-icon lanscape"><img src="images/bgblog.jpeg" alt="" /></a>
                                        </figure>
                                        <figure className="gallery-item">
                                            <a href="" className="gallery-icon lanscape"><img src="images/bgblog.jpeg" alt="" /></a>
                                        </figure>
                                        <figure className="gallery-item">
                                            <a href="" className="gallery-icon lanscape"><img src="images/bgblog.jpeg" alt="" /></a>
                                        </figure>
                                    </div>
                                </div>

                                {/* <div className="d-flexs">
                                    <div className="prev-sermon">
                                        <p>Previous Loation</p>
                                        <a href="#">The Call to Remember God</a>
                                    </div> */}
                                    <div className="prev-sermon">
                                        <p>Next Location</p>
                                        <a href="#">The Call to Remember God</a>
                                    </div>
                                {/* </div> */}
                            </div>
                        </div>
                    </div>
                    <div className="sidebar-wrapper-outer">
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
                                    <ul style={{ borderBottom: "1px solid #ccc" }}>
                                        <li>
                                            <a href="#">
                                                <span><img src="./images/bgblog.jpeg" alt="" width="88" height="53" /></span>
                                                <div className="uri-popular">
                                                    <h4 className="text-dark">Mid-Year Church Staff Meeting</h4>
                                                    <span className="entry-meta-popular">
                                                        <span className="posted-on">
                                                            March 9, 2024
                                                        </span>
                                                    </span>
                                                </div>
                                            </a>
                                        </li>
                                    </ul>
                                    <ul style={{ borderBottom: "1px solid #ccc;" }}>
                                        <li>
                                            <a href="#">
                                                <span><img src="./images/bgblog.jpeg" alt="" width="88" height="53" /></span>
                                                <div className="uri-popular">
                                                    <h4 className="text-dark">Mid-Year Church Staff Meeting</h4>
                                                    <span className="entry-meta-popular">
                                                        <span className="posted-on">
                                                            March 9, 2024
                                                        </span>
                                                    </span>
                                                </div>
                                            </a>
                                        </li>
                                    </ul>
                                    <ul style={{ borderBottom: "1px solid #ccc;" }}>
                                        <li>
                                            <a href="#">
                                                <span><img src="./images/bgblog.jpeg" alt="" width="88" height="53" /></span>
                                                <div className="uri-popular">
                                                    <h4 className="text-dark">Mid-Year Church Staff Meeting</h4>
                                                    <span className="entry-meta-popular">
                                                        <span className="posted-on">
                                                            March 9, 2024
                                                        </span>
                                                    </span>
                                                </div>
                                            </a>
                                        </li>
                                    </ul>
                                    <ul style={{ borderBottom: "1px solid #ccc;" }}>
                                        <li>
                                            <a href="#">
                                                <span><img src="./images/bgblog.jpeg" alt="" width="88" height="53" /></span>
                                                <div className="uri-popular">
                                                    <h4 className="text-dark">Mid-Year Church Staff Meeting</h4>
                                                    <span className="entry-meta-popular">
                                                        <span className="posted-on">
                                                            March 9, 2024
                                                        </span>
                                                    </span>
                                                </div>
                                            </a>
                                        </li>
                                    </ul>
                                </div>

                            </aside>

                        </div>
                    </div>
                </div>
            </section> : <LoadingBox />


    )
}
