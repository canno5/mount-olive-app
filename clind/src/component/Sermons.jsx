import React, { useEffect, useState } from 'react'
import { SermonBox } from './SermonBox'
import { SermonMsg } from './SermonMsg'
import { sermonMsg } from '../arrays/sermonarr'
import { getSermons } from '../api/serverapi'

const Sermons = () => {
    const [sermons, setSermons] = useState([]);

    const getSermonsData = async ()=>{
        let res = await getSermons(1, 50);
        setSermons(res.data.msg);   
    }
    // console.log('Se', sermons);
    useEffect(()=>{
        getSermonsData();
    },[])
    return (
            <section className="recent-ser ser-bg">
                <div className="container">
                    <h2 className="text-center">RECENT SERMONS</h2>
                    <div className="container recent-serbox px-0">
                        <SermonBox sermons={[...sermons]} />
                        <div className="ser-boxser">
                            <div className="row gy-4">
                                {/* {sermonMsg.map(val => <SermonMsg key={val.id} title={val.title} img={val.img} date={val.date} />)} */}
                                {sermons.slice(0,6).map(val => <SermonMsg key={val._id} title={val.name} img={val.image} date={val.update}  />)}                          
                            </div>
                        </div>
                    </div>
                    <button type="button" className="btn btn-outline-success">More Sermons</button>
             </div>
            </section>
    )
}

export default Sermons