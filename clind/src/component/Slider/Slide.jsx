import React from 'react'

export const Slide = ({ title, sm_tit, desc, img }) => {
    return (
        <div className="mount-slide">
            <figure className="mb-0">
                <img src={img} alt="" />
            </figure>
            <div className="mount-info mt-4">
                <h4 className="fw-bold">{sm_tit}</h4>
                <h2>{title}</h2>
                <p className="fw-bold">{desc}</p>
                <div className='mount-btns'>
                    <button className="btn btn-primary btn-about">About Us</button>
                    <button className="btn btn-primary btn-find">Find Us</button>
                </div>

            </div>
        </div>
    )
}
