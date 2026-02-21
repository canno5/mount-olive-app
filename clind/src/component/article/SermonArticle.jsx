import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export const SermonArticle = ({ title, date, desc, author, img, comment, view }) => {
    //    console.log(title.replace(" ", "-"));
    // console.log(comment);
    // let item = "The Call for Connection with God";
    // console.log(view);
    // console.log(desc.substring(0,200));
    // console.log(item.toLocaleLowerCase().replaceAll(" ", "-"));
    // let titleLower = title.toLocaleLowerCase().replaceAll(" ", "-")
    let titleLower = title?.toLocaleLowerCase().replaceAll(" ", "-");
    const navigate = useNavigate();
    // let titleLower =  title.trim();
    // console.log(titleLower);
    //    console.log(titleLower);
    const nextPage = ()=>{
        // alert("Hello")
        navigate(`/sermon/play/${titleLower}`)

    }
    return (
        <div className="col-6" onClick={nextPage}>
            <article>
                {/* <div className="sermon-artice"> */}
                <div className="sermon-box sermon-ser">
                    <div className="imgage-ser">
                        <div className='sermon-img'>
                            {/* <img src={"images/"+img} alt="" /> */}
                            <img src={!img  ? "/images/default_placeholder.png" : "/images/"+img} alt="" />
                            {/* <img src={`/images/${img || 'default_placeholder.png'}`} alt="" /> */}
                            {/* clind\public\images\default_placeholder.png */}
                        </div>
                        <div className='sermon-short-desc'>
                            <h4>{title}</h4>
                            <a><i style={{paddingRight:"6px"}} className="fa-regular fa-clock"></i>{date} —By {author}</a>
                            <br />
                            <a><i className="fa-regular fa-comment"></i> {comment?.length}</a>
                            <a><i className="fa-regular fa-eye me-1"></i>{!view ? 0 : view}</a>
                        </div>
                        <p className="sermon-paragrap">{desc?.substring(0,200)}...</p>
                    </div>
                </div>
                <div className="d-flex justify-content-between align-items-center mt-3">
                    <div className="btn-link">
                        {/* <a href="play"><i className="fa-solid fa-play"></i></a> */}
                        <a href={"/sermon/play/" + titleLower + "/#watching"}><i className="fa-solid fa-play"></i></a>
                        <a href={`/sermon/play/${titleLower}/#listening`}><i className="fa-solid fa-headphones"></i></a>
                        <a href="#"><i className="fa-solid fa-file-lines"></i></a>
                        <a href="#" className=''><i className="fa-solid fa-cloud-arrow-down"></i></a>
                    </div>
                    {/* <div className="button-ser"> */}
                    {/* <a href="#" className="read-more nav-link" title="" rel="bookmark">Views Sermons</a> */}
                    <Link to={`/sermon/play/${titleLower}`} className="read-more nav-link" title="" rel="bookmark">Views Sermons</Link>
                    {/* </div> */}
                </div>
                {/* </div> */}
            </article>
        </div>
    )
}
