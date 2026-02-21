import { useState } from "react"
import { getEvent } from "../api/serverapi"
import { useEffect } from "react";

export const useEvents = (page, limit) => {
    const [events, setEvents] = useState([]);
    try {
        let getEventData = async () => {
            // let res = await getEvent(1, 50);
            let res = await getEvent(page,limit);
            setEvents(res.data.msg);
        }
        useEffect(() => {
            getEventData()
        // }, [])
        }, [page]);
        return events

    } catch (err) {
        console.log('The ' + err);
        return err;
    }
}