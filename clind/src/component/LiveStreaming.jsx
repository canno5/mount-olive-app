import React from 'react'
import { DaysComp } from './DaysComp'
import { LiveArray } from '../arrays/LiveArray'
import { streamArr } from '../arrays/streamArr'
import { WhatBelieve } from './WhatBelieve'
const LiveStreaming = ({ title }) => {
    return (
        <>
            <section className="bg-streaming my-5">
                <h5 className="text-center mb-0">{title}</h5>
                <div className="streaming-box">
                    {LiveArray.map(val => <DaysComp day='1' title={val.title} sm_tit='0' />)}
                </div>
                <div className="container live-stream">
                    {streamArr.map(val => <WhatBelieve key={val.id} title={val.title} desc={val.desc} img={val.img} btntitle={val.btnTitle} />)}
                </div>
            </section>
        </>
    )
}

export default LiveStreaming