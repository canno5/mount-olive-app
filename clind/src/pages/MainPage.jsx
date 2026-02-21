import React from 'react'
import Home from '../component/Home'
import LiveStreaming from '../component/LiveStreaming'
import { AboutPastor } from '../component/AboutPastor'
import Sermons from '../component/Sermons'
import { Features } from '../component/Features'
import { DiscoverSec } from '../component/DiscoverSec'
import Mail from '../component/Mail'
import { Map } from '../component/Map'
import { LoadingBox } from '../component/LoadingBox'
// import { Footer } from '../component/header/Footer'
export const MainPage = () => {
    return (
        <>
        {/* <LoadingBox/> */}
            <Home />
            <LiveStreaming title='LIVE STREAMING WILL START IN' />
            <AboutPastor />
            <Sermons />
            <Features title='FEATURED TODAY' />
            <DiscoverSec />
            <Mail />
            <Map />
            {/* <Footer/> */}
        </>
    )
}
