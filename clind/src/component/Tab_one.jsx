import React, { useEffect } from 'react'
import { LastesNewsArticel } from '../component/article/LastesNewsArticel'
import { lastestarr } from '../arrays/latestnewarr'
import { useState } from 'react'
import { useNews } from '../hook/useNews'
import { useBlogs } from '../hook/useBlog'

export const Tab_one = ({ btnTitle, id, cls, cond }) => {
    let {news} = useNews(1,6);
    // console.log("News", news)
    let blogs = useBlogs();
    let [data, setData] = useState([]);
    // let data;
    // cond ? setData(blogs) : setData(news);

    useEffect(()=>{
    cond ? setData(blogs) : setData(news);
    },[news]);
    // cond ? data = blogs : data = news 
    // console.log("data",data)

    // console.log(news);

    // console.log(data);
    // const [news, setNews] = useState([]);
    // const getData = async () => {
    //     let newsData = await useNewsData()
    //     setNews(newsData)
    //     // console.log(newsData);
    //     // console.log('Data', newsData);
    // }

    // getData();
    // console.log("Res", news);
    // useEffect(()=>{
    // },[id])

    // const getNewsData = ()=>{

    // }

    // let newsData = useNewsData()
    // newsData.then(val => {
    //     console.log(val)
    //     setNews(val)
    // })
    // console.log(news);
    // console.log(newsData);

    return (
        <>
            {/* <div id="tab_1" aria-labelledby="ui-id-1" role="tabpanel" aria-hidden="true" */}
            <div id={id} aria-labelledby="ui-id-1" role="tabpanel" aria-hidden="true"
                className={"ui-tabs-panel " + cls}>
                <div className="index-wrapper">
                    <div className="news-content">
                        {/* {lastestarr.map((val, ind) => ind < 3 ? <LastesNewsArticel key={val.id} title={val.title} desc={val.desc} date={val.date} commnet={val.comment} img={val.img} view={val.view} writer={val.writer} titsm={"blog"} /> : null)}; */}
                        {/* {news?.map((val, ind) => ind < 3 ? <LastesNewsArticel key={val._id} title={val.name} desc={val.description} date={val.update} commnet={val.comments} img={val.image} view={val.views} writer={val.author} titsm={"blog"} /> : null)}; */}
                        {data?.map((val, ind) => ind < 3 ? <LastesNewsArticel key={val._id} title={val.name} desc={val.description} date={val.update} commnet={val.comments} img={val.image} view={val.views} writer={val.author} titsm={"blog"} /> : null)};
                        {/* {lastestarr.map(val => val.id <= 3 ? <LastesNewsArticel /> : null)} */}
                        <div className="gal-btn">
                            {/* <a href="#" className="nav-link">More News</a> */}
                            <a href="#" className="nav-link">{btnTitle}</a>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
