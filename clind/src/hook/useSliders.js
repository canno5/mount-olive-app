import { useEffect, useState } from "react";
import { getSlider } from "../api/serverapi";

export const useSlider = () => {
    const [slider, setSliders] = useState([]);
    const getSlidersData = async () => {
        // const data = await getSlider();
        // console.log(data);
        try {
            const res = await fetch('http://localhost:2000/api/admin/sliders');
            const data = await res.json();
            if (res.ok) {
                setSliders(data.msg)
            }
        } catch (err) {
            console.log(err);
        }
    }
    useEffect(() => {
        getSlidersData();
    }, []);
    return slider;
}