import { useEffect } from "react";
import { useState } from "react";
import { getProfile } from "../api/serverapi";

export const useProfile = (page, limit) => {
    try {
        const [profile, setProfile] = useState([]);
        const [res, setRes] = useState({curPage: "", totalPages:"", totalItems:""});
        const getData = async () => {
            // let res = await getProfile(1,limit);
            let res = await getProfile(page,limit);
            // console.log("Res", res)
            if (res.status == 200) {
                setProfile(res.data.msg);
                
                setRes({curPage:res.data.curPage, totalPages:res.data.totalPages, totalItems:res.data.totalItems})
                
                // setRes(res.data)
                // setProfile(res.data);
            }
        }
        // console.log(res)
        useEffect(() => {
            getData();
        // }, [])
        // }, [profile])
        }, [page])
        // return profile
        // return res
        return {profile, res}
        // return res
        // return {profile}
    } catch (err) {
        // console.log('The ' + err);
        return err;
    }
}