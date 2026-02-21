import React from 'react'
import { CarasolItem } from './Slider/CarasolItem'
import { getCarasouelServer } from '../api/serverapi';
export const Features = ({ title }) => {
    let carasouels = getCarasouelServer();
  
    let btnArr = [
        { id: 0, title: "Slide 1", cls: "active", ariallabel: true },
        { id: 1, title: "Slide 2", },
        { id: 2, title: "Slide 3", },
        { id: 3, title: "Slide 4", }
    ]
    return (
        <section className="feature-section my-5">
            <h2 className="text-center pb-5">{title}</h2>
            <div id="carouselExampleIndicators" className="carousel slide" data-bs-ride="carousel">
                {/* <CarasolBtn/> */}
                <div className="carousel-inner">
                    {carasouels.map((val) => <CarasolItem key={val.id} title={val.title} img={val.file} desc={val.description} cls={val.status} />)}
                </div>
                <div className="carousel-indicators car-bot mb-0">
                    {btnArr.map(val => <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to={val.id} class={val.cls}
                        aria-current={val.ariallabel} aria-label={val.title}></button>)}
                </div>
            </div>
        </section>
    )
}