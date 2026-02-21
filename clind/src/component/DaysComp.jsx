import React from 'react'

export const DaysComp = ({title,day, sm_tit}) => {
    return (
        <>
            <div className="days">
                <h5>{title}</h5>
                <div className="daybox">
                    <p>{sm_tit}</p>
                    <p id="day">{day}</p>
                </div>
            </div>
        </>
    )
}
