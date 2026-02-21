export const WhatBelieve = ({ title, desc, img, btntitle }) => {
    return (
        <>
            <div className="streaming-widgetbox">
                        <img src={img} alt="" />
                    <div className="streaming-info mt-3">
                        <h3>{title}</h3>
                        <p>{desc}</p>
                        <button className="btn btn-secondary btn-more text-uppercase">{btntitle}</button>
                    </div>
            </div>
        </>
    )
}
