import React from 'react'

export const PersonReview = ({ name, img, date, comment, rating, reviews }) => {
    // console.log(parseInt(rating)/reviews.length);
    return (
        <>
            <div className="person-review row">
                <div className="col-2">
                    <div className="review-img">
                        <img src={"/images/"+img} alt="" />
                    </div>
                </div>
                <div className="col-8">
                    <div className="review-desc">
                        <p className='pb-4'>{name} – {date}</p>
                        <p>{comment}</p>
                    </div>
                </div>
                <div className="col-2">
                    <ul className="rating-icon ps-0">
                    {/* {reviews.slice(rating).map(val=> <li className="star yellow"><i className="fa fa-star"></i></li>
                    )} */}
                        <li className="star"><i className="fa fa-star"></i></li>
                        <li className="star"><i className="fa fa-star"></i></li>
                        <li className="star"><i className="fa fa-star"></i></li>
                        <li className="star"><i className="fa fa-star"></i></li>
                        <li className="star"><i className="fa fa-star"></i></li>
                    </ul>
                    {/* <div className="rating-icon">
                        <button><i className="fa-solid fa-star"></i></button>
                        <button><i className="fa-solid fa-star"></i></button>
                        <button><i className="fa-solid fa-star"></i></button>
                        <button><i className="fa-solid fa-star"></i></button>
                    </div> */}
                </div>
            </div>
            <hr />
        </>
    )
}