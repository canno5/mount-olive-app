import { useEffect } from "react";
import { useState } from "react";
import { getSermons } from "../api/serverapi";
// export const useSermons = (limit=50) => {
export const useSermons = (page, limit) => {
    // console.log(limit);
    try {
        const [sermons, setSermons] = useState([]);
        const [res, setRes] = useState({totalPages:"", totalItems:"", curPage:""});
        const getData = async () => {
            // let res = await getSermons(1, 50);
            // let res = await getSermons(1,limit);
            let res = await getSermons(page,limit);
            if (res.status == 200) {
                setSermons(res.data.msg);
                let {totalItems, totalPages, curPage} = res.data 
                // setRes(res.data);
                setRes({totalItems, totalPages, curPage});
                // console.log("Res ", res);
            }
        }
        useEffect(() => {
            getData();
        // }, [])
        }, [page])
        return {sermons, res};
        // return res;
        // return sermons;
    } catch (err) {
        console.log('The ' + err);
        return err;
    }
}