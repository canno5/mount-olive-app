import { useEffect, useState } from "react";
export const useLoading = () => {
    const [loading, setLoading] = useState(false);
    useEffect(() => {
        setTimeout(() => {
            setLoading(true);
        }, 1000);
    },[]);
    return {loading, setLoading};
};