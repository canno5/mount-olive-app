import React, { useEffect, useState } from 'react'
import { Slide } from '../component/Slider/Slide';
import { getSlider } from '../api/serverapi';
// import '../component/js/script'
const Home = () => {
    // const [slider, setSlider] = useState([]);
    // const searchFilter = () => {
    //     // document.body.style.backgroundColor = 'red'
    //     // document.querySelector('.home-page').style.backgroundColor = 'red';
    //     document.querySelector('.searc-layer').style.display = 'flex'
    //     document.getElementById('searchbox').focus();

    //     // document.querySelector('.searc-layer').style.visibility = 'visible';


    // };
    // document.querySelector('.btn-cross').addEventListener('click', ()=>{
    //     document.querySelector('.searc-layer').style.display = 'none';
    // });
    // useEffect(()=>{
    const slider = getSlider();
    // setSlider(slider)
    // },[])
    // console.log(slider);

    return (
        <section className="home-page">
            <div className="searc-layer">
                <div className="inp w-100">
                    <button className="btn-cross"> <i className="fa-solid fa-xmark"></i></button>
                    <input type="text" name="" id="searchbox" placeholder="What are you looking For" />
                </div>
            </div>
            {/* let status = val.status.charAt(0).toLowerCase(); */}
            <div id="carouselExampleControls" className="carousel slide" data-bs-ride="carousel">
                <div className="carousel-inner">

                    {slider.map(val => {
                        {/* let status = val.status[0].replace('A', 'a'); */}
                        let status = val.status.replace('A', 'a');
                        {/* console.log(status) */}
                        {/* return <div className={"carousel-item "+status.replace('A', 'a')}> */}
                        return <div className={"carousel-item "+status}>
                            <Slide key={val._id} sm_tit={val.short_title} desc={val.description} img={`/images/${val.file}`} title={val.title} />
                            {/* <Slide key={val._id} sm_tit=    {val.type} desc={val.description} img='/images/bag.jpg' title={val.title} /> */}
                        </div>
                    })}
                    {/* } */}
                    {/* <div className="carousel-item active">
                        <Slide key={1} title='Mount Olive Minitries' sm_tit='Welcome to' desc='Know Jesus. Served God. Spread the Gospel' img='images\bag.jpg' />
                    </div>
                    <div class="carousel-item">
                        <Slide key={2} title='God Loves you' sm_tit='Agape Love' desc='Know Jesus. Served God. Spread the Gospel' img='images\moutbg.jpg' />
                    </div>
                    <div class="carousel-item">
                        <Slide key={3} title='Jesus is the way' sm_tit='Selvation' desc='Know Jesus. Served God. Spread the Gospel' img='images\bgblog.jpeg' />
                    </div> */}
                </div>
                <div class="carasol-btn">
                    <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="prev">
                        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                        <span class="visually-hidden">Previous</span>
                    </button>
                    <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="next">
                        <span class="carousel-control-next-icon" aria-hidden="true"></span>
                        <span class="visually-hidden">Next</span>
                    </button>
                </div>
            </div>
        </section>
    )
}
export default Home