import React from 'react'

export const LatestNewsPost = ({title, date, img}) => {
    return (
        <>
            <ul style={{borderBottom: "1px solid #ccc"}}>
                <li>
                    <a href="#">
                        <span><img src={`/images/${!img  ? "default_placeholder.png" :img}`} alt="" width="88" height="53" /></span>
                        <div className="uri-popular">
                            <h4 className="text-dark">{title}</h4>
                            <span className="entry-meta-popular">
                                <span className="posted-on">
                                    {date}
                                </span>
                            </span>
                        </div>
                    </a>
                </li>
            </ul>
        </>
    )
}
