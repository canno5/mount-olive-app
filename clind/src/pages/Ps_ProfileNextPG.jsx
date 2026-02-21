import React, { useState } from 'react'
import { PsInoArr } from '../arrays/psinfoarr'
import { PastorInfo } from '../component/PastorInfo'
import { Header } from '../component/header/Header'
import { LoadingBox } from '../component/LoadingBox'
import { useNavigate, useParams } from 'react-router-dom'
import { useLoading } from '../hook/useLoading'
import { useProfile } from '../hook/useProfile'
export const Ps_ProfileNextPG = () => {
    // const [pageNumber, setPageNumber] = useState(2);
    // const [pageNumber, setPageNumber] = useState(0);
    // let pageNumber = localStorage.getItem('pageNum') || 2;
    // let pageNumber = 6;
    // console.log(pageNumber/2);
    const [pageNumber, setPageNumber] = useState(6);
    const navigate = useNavigate();
    const loading = useLoading();
    const { id } = useParams();
    // console.log(id);
    // console.log(pageNumber);
    // if(id == 2){
    // const profiles = useProfile(6);
    // }else if(id === 3){
    // const profiles = useProfile(12);
    // }
    // console.log("id "+ id);
    // const profiles = useProfile(6);
    // const profiles = useProfile(pageNumber);
    // const profiles = useProfile(12);
    // const profiles = useProfile(pageNumber);
    // const profiles = useProfile(pageNumber);
    const nextPage = () => {
        // setPageNumber(pageNumber + 1);
        // setPageNumber(pageNumber++);
        // navigate(`/people/page/${pageNumber}`)
        // navigate(`/people/page/3`);
        // navigate(`/people/page/${pageNumber/2}`);
        // location.href = `/people/page/${pageNumber / 6 + 2}`
        // setPageNumber(pageNumber + 12);
        setPageNumber(pageNumber + 6);
        // navigate(`/people/page/${pageNumber/2}`);
        location.href = `/people/page/${pageNumber /2}`
        // localStorage.setItem('pageNum', pageNumber);
    }
    let profiles = useProfile();
    return (
        // loading ?
        // id == 3 ?
        //     // id == pageNumber/2
        //     // ?
        //     loading ? 
        //      <>
        //         <h1>Page 3</h1>
        //     </>  : <LoadingBox/>
        //     : 
        loading ?
            // <StaffLeader/>
            <section className="discover-section my-5">
                <Header />
                <div className="row gy-5">
                    {/* {profiles.slice(6, 12).map(val => <PastorInfo key={val._id} title={val.name} smtitle={val.smTitle} phone={val.phone} email={val.email} img={val.image} desc={val.description} />)} */}
                    {/* {loading ?  */}
                    {profiles.map(val => <PastorInfo key={val._id} title={val.name} smtitle={val.smTitle} phone={val.phone} email={val.email} img={val.image} desc={val.description} />)}
                    <div className="prev-next-btns">
                        {id >= 3 ? <button className='btn-next btn-prev' onClick={() => navigate("/people")}>Prevest</button> : null}
                        {/* <button className=''>Prev</button> */}
                        {/* <button className="">Prev</button>
                        <button>{pageNumber}</button>
                        <button>Next</button> */}
                        {/* <button className='btn-next btn-prev'><span>Prev</span></button> */}
                        {/* <button>{pageNumber}</button> */}
                        {/* <button>{pageNumber/6+1}</button> */}

                        {/* <button className="">{pageNumber / 6}</button> */}
                        {/* <button className="">{pageNumber/6-1}</button> */}
                        {/* <button className="">{pageNumber/6}</button> */}
                        {/* <button className="">{id != 2 ? pageNumber / 6-1 : pageNumber / 6}</button> */}
                        <button>1</button>
                        <button className={id != 2 ? "" : 'active'}>2</button>
                        <button className={id != 3 ? "" : 'active'}>3</button>
                        {/* <button className='btn-next' onClick={nextPage}>NEXT</button> */}


                        {/* <button onClick={() => navigate("/people")}>1</button>
                        <button className="active">2</button>
                        <button className="" onClick={nextPage}>3</button> */}
                        {id < 3 ? <button className='btn-next' onClick={nextPage}>NEXT</button> : null}
                        {/* </ul> */}
                        {/* <button><span>NEXT</span></button>
                        <button><span>NEXT</span></button> */}
                    </div>
                    {/* <ul class="page-numbers"><li><a class="prev page-numbers" href="https://www.probewise.com/demo/wise-church/people/">Previous</a></li><li><a aria-label="Page 1" class="page-numbers" href="https://www.probewise.com/demo/wise-church/people/">1</a></li><li><span aria-label="Page 2" aria-current="page" class="page-numbers current">2</span></li></ul> */}
                </div>
            </section> : <LoadingBox /> 

    )
}
