import React from 'react'

export const Header = () => {
    return (
        <div className="home-staff-link me-0">
            <ul className='ps-0'>
                <li><a href="#">Home</a></li>
                <i className="fa-sharp fa-solid fa-chevron-right"></i>
                <li><a href="#">People</a></li>
            </ul>
            <div className='main-sub-title'>
                <h3 className="d-inline-block">People</h3>
                <p>Mount Olive Minitries organization which composes of pastors, leaders and other staffs.</p>
            </div>
        </div>
    )
}
