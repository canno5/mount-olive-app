import React, { useEffect, useState } from 'react'
import { LinkButton } from './LinkButton'

export const SermonBox = ({sermons}) => {
    const [sermonObj, setSermonObj] = useState({})
    // console.log(...sermons);
    // let {_id} = [...sermons]
    // console.log(_id); 

    useEffect(()=>{
        setSermonObj(...sermons)
        // console.log(sermons);
    },[sermons])
    // console.log(sermonObj);
    const iconArr = [
        { id: 1, link: "", icon: "fa-play" },
        { id: 2, link: "", icon: "fa-headphones"},
        { id: 3, link: "", icon: "fa-file-lines"},
        { id: 4, link: "", icon: "fa-cloud-arrow-down"}
    ]
    return (
        <>
            <div className="sermon-box">
                <div className="imgage-ser">
                    <figure>
                        {/* <img src="images\sermonmain.jpg" alt="" /> */}
                        <img src={`images/${sermonObj?.image}`} alt="" />
                    </figure>
                    {/* <h4 className='ps-0'>The Call for Connection with God</h4> */}
                    <h4 className='ps-0'>{sermonObj?.name}</h4>
                    <a style={{ color: "#777" }}><i className="fa-regular fa-clock"></i> SEPTEMBER 3, 2016 —BY PR. MIKE
                        HERNANDEZ </a>
                    <a style={{ color: "#777" }}><i className="fa-regular fa-comment"></i> 0</a>
                    <p>{sermonObj?.description?.substring(0,350)}...</p>
                </div>
                <div className="btn-link mt-3">
                {iconArr.map(val=> <LinkButton key={val.id} link={val.link} icon={val.icon}/>)}
                {/* {iconArr.map(val => <LinkButton/>)} */}
                    {/* {iconArr.map(val => <LinkButton key={val.id} link={val.link} icon={val.icon}/>)} */}
                    {/* <a href="#" className="text-dark"><i className="fa-solid fa-play"></i></a> */}
                    {/* <a href="#" className="text-dark"><i className="fa-solid fa-headphones"></i></a>
                        <a href="#" className="text-dark"><i className="fa-solid fa-file-lines"></i></a>
                        <a href="#" className="text-dark"><i className="fa-solid fa-cloud-arrow-down"></i></a> */}
                </div>
            </div>
        </>
    )
}
