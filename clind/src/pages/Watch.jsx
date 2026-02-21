import React from 'react'
import { useLoading } from '../hook/useLoading';
import { LoadingBox } from '../component/LoadingBox';

export const Watch = () => {
    const loading = useLoading();

    function watchMessage() {
        document.getElementById('watch-sermon').classList.add("active");
        document.getElementById('schedule-sermon').classList.remove("active");
        document.getElementById('guide-sermon').classList.remove("active");

        document.getElementById("watching").style.display = 'block'
        document.getElementById("watching").ariaHidden = true;
        document.getElementById("schedule").style.display = 'none'
        document.getElementById("schedule").ariaHidden = false;
        document.getElementById("guide").style.display = 'none'
        document.getElementById("guide").ariaHidden = false;

    }
    function scheduling() {
        document.getElementById('schedule-sermon').classList.add("active");
        document.getElementById('watch-sermon').classList.remove("active");
        document.getElementById('guide-sermon').classList.remove("active");

        document.getElementById("watching").style.display = 'none'
        document.getElementById("watching").ariaHidden = false;
        document.getElementById("schedule").style.display = 'block'
        document.getElementById("schedule").ariaHidden = true;
        document.getElementById("guide").style.display = 'none'
        document.getElementById("guide").ariaHidden = false;

    }
    function guiding() {
        document.getElementById('schedule-sermon').classList.remove("active");
        document.getElementById('watch-sermon').classList.remove("active");
        document.getElementById('guide-sermon').classList.add("active");

        document.getElementById("watching").style.display = 'none'
        document.getElementById("watching").ariaHidden = false;
        document.getElementById("schedule").style.display = 'none'
        document.getElementById("schedule").ariaHidden = false;
        document.getElementById("guide").style.display = 'block'
        document.getElementById("guide").ariaHidden = true;

    }

    return (
        loading ?         <>
            <section className="container watch-livestreaming">
                <div className="home-staff-link py-4">
                    <ul className="pb-0">
                        <li><a href="index.html">Home</a></li>
                        <i className="fa-sharp fa-solid fa-chevron-right"></i>
                        <li><a href="watch.html">Watch Live</a></li>
                    </ul>
                    <h2 className='text-center mb-0'>Watch Live</h2>
                </div>
                <div className="locations">
                    <div className="link-icon w-100 d-flex lh-base justify-content-center">
                        <a href="#" className="fac-sha text-decoration-none"><i className="fa-brands fa-facebook-f"></i>Shared
                            on Facebook</a>
                        <a href="#" className="twi-sha text-decoration-none"><i className="fa-brands fa-twitter"></i>Tweet
                            on Twitter</a>
                        <a href="#" className="lin-sha text-decoration-none"><i className="fa-brands fa-linkedin-in"></i></a>
                        <a href="#" className="pin-sha text-decoration-none"><i className="fa-brands fa-pinterest"></i></a>
                        <a href="#" className="env-sha text-decoration-none"><i className="fa-solid fa-envelope"></i></a>
                    </div>
                </div>
                <div className="sermon-bars">
                    <div className="serartmount w-100 d-block me-0">
                        <div className="single-post">
                            <ul className="tab-nav justify-content-end">
                                <li className="nav-item">
                                    <a className="nav-links active" href="#watching" id="watch-sermon"
                                        onClick={watchMessage}>Watch</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-links" aria-current="page" href="#schedule" id="schedule-sermon"
                                        onClick={scheduling}>Schedule</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-links" href="#guide" id="guide-sermon" onClick={guiding}>Guide</a>
                                </li>
                            </ul>
                            <div className="tab-content tab-gallery">
                                <div id="watching" aria-labelledby="ui-id-1" role="tabpanel" aria-hidden="true"
                                    className="ui-tabs-panel ui-corner-bottom ui-wiget-content">
                                    <div className="wacht-sec watch-pad">
                                        <iframe width="100%" height="400"
                                            src="https://www.youtube.com/embed/v1ptRnr_XD4?si=ma6YozInVgY492Cs"
                                            title="YouTube video player" frameborder="0"
                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                            allowfullscreen></iframe>
                                        <p className="text-center text-uppercase text-light mb-0">Next Live Streaming will start in
                                        </p>
                                    </div>
                                </div>
                                <div id="schedule" aria-labelledby="ui-id-1" role="tabpanel" aria-hidden="false"
                                    className="ui-tabs-panel ui-corner-bottom ui-wiget-content ">
                                    <div className="">
                                        <div className="msg-read schedule-read">
                                            <div className="schedule-content">
                                                <h3 className="mb-0">Live Streaming Services</h3>
                                                <button type="button" className="btn btn-secondary text-uppercase">
                                                    <a href="#" target="_blank">Download Schedule</a>
                                                </button>
                                                <table className="schedule-group">
                                                    <thead>
                                                        <tr>
                                                            <td>Day</td>
                                                            <td>Services</td>
                                                            <td>Timing</td>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        <tr>
                                                            <td>Sunday</td>
                                                            <td>Sunday School Service</td>
                                                            <td>8:30 – 9:30 AM</td>
                                                        </tr>
                                                        <tr>
                                                            <td></td>
                                                            <td>Sunday School Service</td>
                                                            <td>8:30 – 9:30 AM</td>
                                                        </tr>
                                                        <tr>
                                                            <td></td>
                                                            <td>Sunday School Service</td>
                                                            <td>8:30 – 9:30 AM</td>
                                                        </tr>

                                                        <tr>
                                                            <td>Wednesday</td>
                                                            <td>Prayer Meeting</td>
                                                            <td>5:00 – 8:00 PM</td>
                                                        </tr>
                                                        <tr>
                                                            <td>Friday</td>
                                                            <td>Last Friday of the Month</td>
                                                            <td>7:00 PM – 12:00 AM</td>
                                                        </tr>
                                                        <tr>
                                                            <td></td>
                                                            <td>Special Service</td>
                                                            <td>8:00 AM – 12:00 PM</td>
                                                        </tr>
                                                    </tbody>
                                                </table>

                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div id="guide" aria-labelledby="ui-id-1" role="tabpanel" aria-hidden="false"
                                    className="ui-tabs-panel ui-corner-bottom ui-wiget-content">
                                    <div className="msg-read my-5">
                                        <h2 className="mb-0 py-3">Live Streaming Guide</h2>
                                        <p className="mb-0">This is a guide for our live streaming viewers. These instructions or steps
                                            will guide you to the general troubleshooting if something happens wrong
                                            before or during the live stream. If your problem is beyond the scope of
                                            this guide, feel free to chat or contact us through the live chat box on the
                                            bottom right of this page. You need to register first to chat with our
                                            support team.</p>
                                        <h2 className="general-head mb-0 py-3">General Troubleshooting</h2>
                                        <p><span className="one-circle">1</span> If live streaming won’t work, refresh your page by pressing f5 or to your browser’s preferences.</p>
                                        <p><span className="one-circle">2</span> There are several factors to consider why live streaming is having an issue.</p>
                                        <p><span className="one-circle">3</span> This WordPress theme is unique to other church WordPress themes because it has live streaming sections for churches.</p>
                                        <p><span className="one-circle">4</span> Why choose this church WordPress theme? It is because it is simple.</p>
                                        <p><span className="one-circle">5</span> Rock-solid and blazing fast WordPress theme? Wise Church is your choice.</p>
                                    </div>

                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </> : <LoadingBox/>

    )
}
