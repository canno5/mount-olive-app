import { useState } from "react"
import { getNews } from "../api/serverapi"
import { useEffect } from "react";

export const useNews = (page, limit) => {
    // console.log(page, limit)
    const [news, setNews] = useState([]);
    const [res, setRes] = useState({ totalPages: "", totalItems: "", curPage: "" });
    try {
        let getNewsData = async () => {
            let res = await getNews(page, limit);
            setNews(res.data.msg);
            let { totalItems, totalPages, curPage } = res.data
            setRes({ totalItems, totalPages, curPage });
        }
        useEffect(() => {
            getNewsData()
            // console.log('called')
        }, [page])
        // return news
        return { news, res }

    } catch (err) {
        console.log('The ' + err);
        return err;
    }

    // async function getSlide(){
    // const data = await  getSlider();
    // return data
    // console.log(data);
    // console.log(data);
    // }
    // console.log(datas);
}