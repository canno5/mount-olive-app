import React from 'react'
import { NavLink } from 'react-router-dom'
export const LoadingBox = () => {
    return (

        <div className="loading-box">
            <div className="logo">
                <div className="loading-btn">
                </div>
                <NavLink to="/"><img src="/images/mountolive.webp" alt="" /></NavLink>
                {/* <div className="loading"></div> */}
            </div>
            {/* <span className='loading'></span>
            <span className='loading'></span> */}
        </div>
    )
}