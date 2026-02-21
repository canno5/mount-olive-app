import React from 'react'
import { Content_Gal } from '../component/Content_Gal'
import { useLoading } from '../hook/useLoading'
import { LoadingBox } from '../component/LoadingBox'
import { useMinitry } from '../hook/useMinit'
import { useGallries } from '../hook/useMini'
import { useNavigate } from 'react-router-dom'

export const Minitries = ({ title }) => {
    const loading = useLoading();
    const minitries = useMinitry();
    const galleries = useGallries();
 
    const navigate = useNavigate()
    // console.log("Galler", galleries)
    // console.log(minitries)

    
    return (
        loading.loading ? <section className="mount-galleries my-5">
            <div className="container">
                <div className="home-staff-link">
                    <ul>
                        <li><a href="#">Home</a></li>
                        <i className="fa-sharp fa-solid fa-chevron-right"></i>
                        <li><a href="#">Mount Olive Minitries</a></li>
                    </ul>
                    <h3 className="sermon-heading">{title} </h3>
                    <p className="fs-6 mb-0"></p>
                </div>
                <div className="mom-content-gally">
                    {/* <div className="img-gallery">
                        <img src="images/dr.munir.jpg" alt="" />
                        <h2 className="fs-4 text-center py-3">Mount Olive Ministries</h2>
                    </div> */}
                    <div className="row">
                        {location.pathname === "/gallery" ? galleries.map(val =>
                            <Content_Gal key={val._id} img={val.img_1} title={val.title} />
                        ) : minitries.map(val =>
                            <Content_Gal key={val._id} img={val.image} title={val.title} />
                        )}
                        {/* {minitries.map(val =>
                            <Content_Gal key={val._id} img={null} title={val.title} />
                        )} */}
                    </div>
                </div>
            </div>
        </section> : <LoadingBox/>
    )
}
