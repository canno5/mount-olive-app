import React from 'react'
export const CarasolBtn = () => {
    let btnArr = [
        { id: 0, title: "Slide 1", cls: "active", ariallabel: true },
        { id: 1, title: "Slide 2", },
        { id: 2, title: "Slide 3", },
        { id: 3, title: "Slide 4",}
    ]
    return (
            <div className="carousel-indicators car-bot mb-0">
                {/* {btnArr.map(val => <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to={val.id} class={val.cls}
                    aria-current={val.ariallabel} aria-label={val.title}></button>)} */}
                <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" class="active"
                    aria-current="true" aria-label="Slide 1"></button>
                <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1"
                    aria-label="Slide 2"></button>
                <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2"
                    aria-label="Slide 3"></button>
                <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="3"
                    aria-label="Slide 4"></button>
            </div>
    )
}