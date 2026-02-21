import React from 'react'
import { useLoading } from '../hook/useLoading'
import { Content_Gal } from '../component/Content_Gal';
import { useGallries } from '../hook/useMini';
import { LoadingBox } from '../component/LoadingBox';
import { useParams } from 'react-router-dom';

const Photos = () => {
    const loading = useLoading();
    const galleries = useGallries();
    const { id } = useParams();
    let title = id.replaceAll("-", " ").toUpperCase()
    return (
        loading.loading ? <section className="mount-galleries my-5">
            <div className="container w-50 px-0">
                <div className="home-staff-link">
                    <ul>
                        <li><a href="#">Home</a></li>
                        <i className="fa-sharp fa-solid fa-chevron-right"></i>
                        <li><a href="#">Mount Olive Minitries</a></li>
                    </ul>
                    <h2 className="w-100 border-0 text-center my-4">{title} </h2>
                    {/* <h3 className="sermon-heading text-center">{"title"} </h3> */}
                    {/* <p className="fs-6 mb-0">Canno</p> */}
                </div>
                <div className="row mx-0 px-0">
                    {galleries.map(val =>
                        <div className="col-4 px-0"> <img src={`/images/${!val.img_1 ? "default_placeholder.png" : val.img_1}`} alt="" className='border-0' />
                        </div>
                    )}


                </div>
            </div>
        </section> : <LoadingBox />
    )
}

export default Photos
