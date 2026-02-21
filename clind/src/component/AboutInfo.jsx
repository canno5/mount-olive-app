import React from 'react'
import { useNavigate } from 'react-router-dom'

export const AboutInfo = ({ title, smtitle, desc, btntit }) => {
    let navigate = useNavigate();
    const nextPage = () => {
        // window.location.href = '/profile';
        //    location.href = '/profile';
        navigate(`/people/${title.replaceAll(" ", "-").toLowerCase()}`)

    }
    return (
        <div className="philopy-info">
            <h2>{title}</h2>
            <h4>{smtitle}</h4>
            <p>{desc}
            </p>
            <button className="btn-more-ps text-uppercase" onClick={nextPage}>{btntit}</button>
        </div>
    )
}
