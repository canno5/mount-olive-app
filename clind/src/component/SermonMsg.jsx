import React from 'react'
import { Navigate, useNavigate } from 'react-router-dom';

export const SermonMsg = ({ title, date, img }) => {
    let months = ["Januray", "Feburay", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    let navigate = useNavigate();
    let titleSermon  = title.replaceAll(' ', '-').toLowerCase();
    return (
        <div className="chi-boxs col-4" onClick={()=> navigate(`/sermon/play/${titleSermon}`)}>
            <div className='sermon-img'>
                {/* <img src={!img ? "/images/default_placeholder.png" :  `/images/${img}`} alt="" /> */}
                <img src={`/images/${!img ? 'default_placeholder.png' : img}`} alt="" />
            </div>
            <p>{title.length > 20 ? `${title.substring(0, 28)}...` : title}</p>
            {/* <p>{title}</p> */}
            <a className='text-uppercase text-decoration-none'><i className="fa-regular fa-clock"></i> {months[date.substring(5, 7)-1] +  '-' + date.substring(8,10) + "-"+ date.substring(0, 4) }</a>
        </div>
    )
}
