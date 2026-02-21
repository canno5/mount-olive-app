import React from 'react'

export const CarasolItem = ({cls, title, desc, img}) => {
    console.log(cls);
    return (
        <>
            <div className={"carousel-item "+cls.toLowerCase()}>
                <div class="cara-itemBox">
                    <figure className='mb-0'>
                        <img src={"images/"+img} alt="" />
                    </figure>
                    <div class="feature-box">
                        <h3>{title}</h3>
                        <p>{desc}
                        </p>
                        <div class="btn-secon">
                            <button type="button" class="btn btn-outline-dark">Read More</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
