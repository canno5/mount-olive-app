import React from 'react'

export const Relate_Sermon = ({ title, img }) => {
    return (
        <div className="article-sermon col-4">
            <article>
                <figure>
                    <img src={!img ? "/images/default_placeholder.png" : "/images/" + img} alt="Relate Sermon" title={title} />
                </figure>
                <h3>{title}</h3>
                {/* <h5>{title}</h5> */}
            </article>
        </div>
    )
}
