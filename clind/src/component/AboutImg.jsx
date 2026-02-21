import React from 'react'

const AboutImg = ({ img }) => {
    return (
        <div className='ps-img'>
            <img src={!img ? "defauktplaceholder.png" : img} alt="" />
        </div>
    )
}

export default AboutImg