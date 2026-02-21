import React from 'react'

export const MailInpuBox = () => {
    return (
        <div className="mail-input-box d-flex">
            <input type="email" className="form-control shadow-none" placeholder="Enter Email Address" aria-label="Recipient's username" aria-describedby="basic-addon2" />
            {/* <button className="input-group-text" id="basic-addon2">Subscribe</button> */}
            <button className="" id="basic-addon2">Subscribe</button>
        </div>
    )
}
