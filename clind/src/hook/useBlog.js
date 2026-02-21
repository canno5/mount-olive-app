import { useState } from "react"
import { useEffect } from "react";
import { getBlog } from "../api/serverapi";

export const useBlogs = () => {
    const [blogs, setBlogs] = useState([]);
    let getBlogData = async () => {
        try {
            let res = await getBlog(1, 50)
            setBlogs(res.data.msg);
        } catch (err) {
            console.log(err);
        }
    }
    useEffect(() => {
        getBlogData()
    }, [])
    return blogs
}