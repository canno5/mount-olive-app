import React from 'react'
import { useMinitry } from '../hook/useMinit'

export const Gallery_Tab = ({btnTitle}) => {

    const minitries = useMinitry();
    // console.log(minitries)
    return (
        <div id="tab_3" aria-labelledby="ui-id-1" role="tabpanel" aria-hidden="false"
            className="ui-tabs-panel ui-corner-bottom ui-wiget-content">
            <div className="index-wrapper">
                <div className="news-content galllery-content">
                    {/* {minitries.map(val=> < */}
                        <div className="index-divider">
                        <article id="post-45" className="post-45">
                            {/* <div className="gallery-thumbanail">
                                <div className="home-index-thumbanail gal-image-w">
                                    <a href="">
                                        <img src="images/bgblog.jpeg" alt="" />
                                    </a>
                                </div>
                                <h2 className="thumnail-title">Mount Olive Ministries</h2>
                            </div> */}
                            {minitries.map(val=><div className="gallery-thumbanail">
                                <div className="home-index-thumbanail gal-image-w">
                                    <a href="">
                                        <img src="images/bgblog.jpeg" alt="" />
                                    </a>
                                </div>
                                <h2 className="thumnail-title">Mount Ministries</h2>
                            </div>
                            )}
                            
                        </article>
                    </div>
                    {/* )} */}
                    {/* <div className="index-divider">
                        <article id="post-45" className="post-45">
                            <div className="gallery-thumbanail">
                                <div className="home-index-thumbanail gal-image-w">
                                    <a href="">
                                        <img src="images/bgblog.jpeg" alt="" />
                                    </a>
                                </div>
                                <h2 className="thumnail-title">Mount Olive Ministries</h2>
                            </div>
                            <div className="gallery-thumbanail">
                                <div className="home-index-thumbanail gal-image-w">
                                    <a href="">
                                        <img src="images/bgblog.jpeg" alt="" />
                                    </a>
                                </div>
                                <h2 className="thumnail-title">Mount Ministries</h2>
                            </div>
                        </article>
                    </div> */}
                    {/* <div className="index-divider">
                        <article id="post-45" className="post-45">
                            <div className="gallery-thumbanail">
                                <div className="home-index-thumbanail gal-image-w">
                                    <a href="">
                                        <img src="images/bgblog.jpeg" alt="" />
                                    </a>
                                </div>
                                <h2 className="thumnail-title">Mount Ministries</h2>
                            </div>
                            <div className="gallery-thumbanail">
                                <div className="home-index-thumbanail gal-image-w">
                                    <a href="">
                                        <img src="images/bgblog.jpeg" alt="" />
                                    </a>
                                </div>
                                <h2 className="thumnail-title">Mount Ministries</h2>
                            </div>
                        </article>
                    </div>
                    <div className="index-divider">
                        <article id="post-45" className="post-45">
                            <div className="gallery-thumbanail">
                                <div className="home-index-thumbanail gal-image-w">
                                    <a href="">
                                        <img src="images/bgblog.jpeg" alt="" />
                                    </a>
                                </div>
                                <h2 className="thumnail-title">Mount Ministries</h2>
                            </div>
                            <div className="gallery-thumbanail">
                                <div className="home-index-thumbanail gal-image-w">
                                    <a href="">
                                        <img src="images/bgblog.jpeg" alt="" />
                                    </a>
                                </div>
                                <h2 className="thumnail-title">Mount Ministries</h2>
                            </div>
                        </article>
                    </div> */}
                    <div className="gal-btn">
                        <a href="#" className="nav-link">{btnTitle}</a>
                    </div>
                </div>
            </div>
        </div>
    )
}
