import { useState } from "react"
import { useEffect } from "react";
import { galleryGetData } from "../api/serverapi";

export const useGallries = () => {
    const [galleries, setGalleries] = useState([]);
    try {
        let getGalData = async () => {
            let res = await galleryGetData(1, 50);
            setGalleries(res.data.msg);
        }
        useEffect(() => {
            getGalData()
        }, [])
        return  galleries;
    } catch (err) {
        console.log('The ' + err);
        return err;
    }
}