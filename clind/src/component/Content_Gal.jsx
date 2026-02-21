import React from 'react'
import { useNavigate } from 'react-router-dom'
export const Content_Gal = ({ img, title }) => {
    const navigate = useNavigate()
    // let titleSm = title.toUpperCase()
    // let titleSm = title.toLowerCase().replace(" ", "")
    let titleSm = title.toLowerCase().replaceAll(" ", "-")
    const galleryPage = ()=>{
        // alert("Hello")
        navigate('/gallery/photos/'+titleSm)
    }
    return <div className="col-4">
        <div className="img-gallery" onClick={galleryPage}>
            <img src={`/images/${!img ? "default_placeholder.png" : img}` } alt="" />
            <h2 className="fs-4 text-center py-3">{title}</h2>
        </div>
    </div>
}