import { useEffect, useState } from "react"
import { getMinistrys } from "../api/serverapi"

export const useMinitry = ()=>{
    const [minitries, setMinitries] = useState([])
    const getMiniData = async ()=>{
        let res = await getMinistrys(1);
        setMinitries(res.data.msg)
    }
    useEffect(()=>{
        getMiniData();
    },[]);
    return minitries;
}