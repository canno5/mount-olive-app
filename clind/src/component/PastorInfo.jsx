import React, { useEffect } from 'react'
import { useState } from 'react';
import { NavLink } from 'react-router-dom'

export const PastorInfo = ({img, title, smtitle, desc, email, phone }) => {
    // console.log(img);  
    // console.log(img);
    // const [image, setImage] = useState('defauktplaceholder.jpg');
    
    let titleSm = title.replaceAll(" ", "-").toLowerCase();
    // console.log(titleSm);
    // useEffect(()=>{
    //     setImage(img);

    // },[])
    return (
        // <div className='col-4 px-0'>
        <div className='col-4'>
            <div className="index-divider index-divider-grid">
                <article>
                    <div className="thumbnail">
                    {/* /images/dr.munir.jpg */}
                    {/* <h1>{"True" && "False"}</h1> */}
                    {/* <h1>{"False" && "False"}</h1> */}
                    {/* <h1>{"True" || "False"}</h1>
                    <h1>{"" || "False"}</h1> */}
                        {/* <a href="#"><img src={"/"+ img} alt="" /></a> */}
                        <a href="#"><img src={`/images/${img || 'defauktplaceholder.png'}`} alt="" /></a>
                        {/* <a href="#"><img src={`/images/${image}`} alt="" /></a> */}
                    
                        {/* <a href="#"><img src={`/images/${img}` || '/images/defauktplaceholder.jpg'} alt="" /></a> */}
                    </div>
                    <header>
                        <div className="ps-info">
                            <h5 className="m-0 pt-2">{title}</h5>
                            <span className="sen-ps-syb py-2 d-insline-block">{smtitle}</span>
                            <br />
                            <span>
                                <span className="pe-2">{phone}</span>
                                <a href="#">{email}</a>
                            </span>
                        </div>
                    </header>
                    <div className="para-pas">
                        {/* <p className='py-2'>{`${desc.substring(0,145)}...`}</p> */}
                        <p className='py-2'>{`${desc.substring(0,145)}...`}</p>
                        {/* <a href="profile">View Profile</a> */}
                        {/* <NavLink to={`/profile/${title.replace(" ", "_").toLowerCase()}`}>View Profile</NavLink> */}
                        <NavLink to={`/people/${titleSm}`}>View Profile</NavLink>
                    </div>
                </article>
            </div>
        </div>
    )
}
