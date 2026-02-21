import React from 'react'
export const NewsEventArticle = ({ title, date, time, img, sons, month }) => {
    return <figure className='col-4'>
        <div className="news-box-img">
            <img src={img} alt="" />
        </div>
            <div className="main_date-img">
                <div className="date-box">
                    <p className="date-eve">{date}</p>
                    <p className="month-eve">{month}</p>
                    <p className="sice-eve">{sons}</p>
                </div>
            </div>
            <div className="uri-popular ps-0">
                <p>{title}</p>
                {/* <span className="entry-meta-popular"> */}
                    <span className="posted-on">
                        {time}
                    </span>
                {/* </span> */}
            </div>
        </figure>
    // </div>
}