import React from 'react'

export const DonateInputBox = ({title, value, onEvent, placeholder, type, cls, clstwo, name}) => {
    return (
        <div className={"mb-3 w-100 me-3 inputField "+clstwo}>
            <div className="d-flex">
                <label htmlFor="exampleFormControlInput1" className="form-label">{placeholder} <i
                    className="fa-solid fa-asterisk"></i></label>
                <div className="iconBox">
                    <i className="fa-solid fa-circle-question fw-light"></i>
                    <p className={"text "+cls}>{title}</p>
                </div>
            </div>
            <input type={type} className="form-control" id="exampleFormControlInput1"
                placeholder={placeholder} name={name} onChange={onEvent} value={value} required autoComplete='ofsf' />
        </div>
    )
}
