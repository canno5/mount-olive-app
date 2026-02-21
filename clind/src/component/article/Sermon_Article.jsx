import React from 'react'

export const Sermon_Article = ({img, title}) => {
    return <div className="article-sermon col-4">
        <article>
            <figure className='mb-0'>
                <img src={img} alt="" />
            </figure>
            <h3 className='title-post'>{title}
            </h3>
        </article>
    </div>
}
