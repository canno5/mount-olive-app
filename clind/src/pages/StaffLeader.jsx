import { Fragment, useEffect, useState } from 'react'
import { PastorInfo } from '../component/PastorInfo'
// import { PsInoArr } from '../arrays/psinfoarr'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { LoadingBox } from '../component/LoadingBox'
import { useLoading } from '../hook/useLoading'
import { Header } from '../component/header/Header'
import { getProfile } from '../api/serverapi'
import { useProfile } from '../hook/useProfile'
export const StaffLeader = () => {
    // const [profiles, setProfiles] = useState([])
    // const [profiles, setProfiles] = useState({});
    // const [pageNumber, setPageNumber] = useState(1);
    const { id } = useParams();
    const [pageNumber, setPageNumber] = useState(1);
    // const [limit, setLimit] = useState(6);
    // let profiles = useProfile(pageNumber, limit);
    // let profiles = useProfile(pageNumber, 6);
    // let res = useProfile(pageNumber, 6);
    // let profile = useProfile(pageNumber, 6);
    let {profile, res} = useProfile(pageNumber, 6);
    // const [profile, setProfile] = useState([]);

    // console.log(profile.curPage)
    // console.log(profile)
    // console.log(res)
    // console.log("Profile ", profiles);
    // console.log(limit)
    const navigate = useNavigate();
    const loadObj = useLoading();
    // let loading = useLoading();
    const getProfiles = async () => {
        if (!id) {
            let res = await useProfile(pageNumber, 6);
            // let res = await getProfile(pageNumber, limit);
            // setProfiles(res.data);
        } else {
            let res = await getProfile(id);
            // setProfiles(res.data);
        }
        // let res = await useProfile(1);
        // setProfiles(res.data.msg);
        // console.log(res);

    }
    useEffect(() => {
        // setProfile(res.msg)
        // getProfiles();
        // }, [pageNumber])
    }, [])
    // console.log(profiles);
    // }, [pageNumber, id])
    // }, [id])
    // }, [pageNumber, profiles])
    // }, [profiles])
    // },[loading, pageNumber])
    // const profiles = useProfile(pageNumber);
    // console.log(profiles);
    // console.log(profiles.curPage);
    // console.log(profiles.totalItems/6);

    // setProfile(profiles.msg);

    // useEffect(() => {
    //     if (id == 2) {
    //         setPageNumber(pageNumber+6);
    //     } else if (id == 3) {
    //         setPageNumber(pageNumber+12);
    //     }
    // }, [pageNumber]);


    // const location  = useLocation();
    // console.log(location);
    // console.log(location.pathname);

    // const profiles = useProfile(6);
    // console.log(profiles);
    // useEffect(() => {
    //     console.log('code');
    // },[])
    // console.log(pageNumber);

    // console.log(profiles);
    const prevPage = () => {
        loading();
        if(pageNumber > 1 ){
            setPageNumber(pageNumber - 1) 
            navigate(`/people/page/${pageNumber - 1}`);
        } 
        // pageNumber > 1 ? setPageNumber(pageNumber - 1) : null;

        // pageNumber > 0 ? setPageNumber(pageNumber - 6) : null;
        // pageNumber > 1 ? setPageNumber(pageNumber - 6) : null;
        // pageNumber > 1 ? setPageNumber(pageNumber - 6) : null;
        // loadObj.loading ? pageNumber > 1 ? setPageNumber(pageNumber - 1) : null : null;
        // navigate("/people");
        // navigate(`/people/page/${pageNumber / 6}`)


    }
    // console.log(profiles);
    const loading = () => {
        loadObj.setLoading(false);
        setTimeout(() => {
            loadObj.setLoading(true);
        }, 1000);
    }
    const nextPage = () => {
        loading();

        // loading = false;
        // loadObj.setLoading(false);
        // setTimeout(() => {
        //     loadObj.setLoading(true);
        // }, 1000);
        // if (loadObj.loading || profiles.curPage < profiles.totalPages) {
        // if (loadObj.loading && profiles.curPage < profiles.totalPages) {
        //     setPageNumber(pageNumber + 1)
        // }
        // console.log(pageNumber);
        // loadObj.loading ?

        //7/2 today code

        // if (profiles.curPage < profiles.totalPages) {
        setPageNumber(pageNumber + 1);
        // setLimit(limit + 1);
        // setLimit(limit +limit);
        // console.log("Limit ", limit)
        navigate(`/people/page/${pageNumber + 1}`);
        // navigate(`/people/page/${pageNumber}`);
        // setPageNumber(1 + pageNumber);
        // navigate(`/people/page/${pageNumber + 1}`);
        // navigate(`/people/page/${id}`);
        // navigate(`/people/page/${pageNumber}`);


        // localStorage.setItem('pageNum', pageNumber );

        // navigate(`/people/page/${pageNumber+1}`);
        // localStorage.setItem('pageNum', pageNumber+1);
        // localStorage.setItem('pageNum', (pageNumber+1));
        // navigate(`/people/page/${pageNumber}`);
        // }
        // navigate(`/people/page/${pageNumber}`);

        // else{
        //     navigate(`/people`);
        // }

        // navigate(`/people/page/${pageNumber+1}`);
        // navigate(`/people/page/${profiles.curPage }`);
        // navigate(`/people/page/${pageNumber}`);
        // navigate(`/people/page/${profiles?.curPage}`);
        // navigate(`/people/page/${pageNumber + 1}`);
        // navigate(`/people/page/${pageNumber}`);
        // localStorage.setItem('pageNum', pageNumber);

        // navigate(`/people/page/${profiles?.curPage && 1}`);
        // localStorage.setItem('pageNum', pageNumber );
        // localStorage.setItem('pageNum', profiles.curPage );

        // profiles.curPage < profiles.totalPages ? setPageNumber(pageNumber + 1) : null;
        // navigate(`/people/page/${pageNumber}`)

        //  : null;
        // console.log(pageNumber); 
        // : loadObj.setLoading(true);
        // console.log(pageNumber);
        // setPageNumber(pageNumber + 6);
        // if (pageNumber > 0) {
        // localStorage.setItem('pageNum', pageNumber);
        // }
        // localStorage.setItem('pageNum', pageNumber);
        // navigate(`/people/page/${pageNumber / 6 + 2}`)
        // navigate(`/people/page/${pageNumber / 6 + 2}`)
        // location.href = `/people/page/${pageNumber / 6 + 2}`

        // setPageNumber(6+pageNumber);
        // console.log(pageNumber);
        // localStorage.setItem('pageNum', pageNumber);
        // setPageNumber(pageNumber++);
    }
    // console.log(profiles);
    // console.log(pageNumber);
    return (
        <Fragment>
            {loadObj.loading ? <section className="discover-section my-5">
                {/* <div className="home-staff-link me-0">
                    <ul className='ps-0'>
                        <li><a href="#">Home</a></li>
                        <i className="fa-sharp fa-solid fa-chevron-right"></i>
                        <li><a href="#">People</a></li>
                    </ul>
                    <div className='main-sub-title'>
                        <h3 className="d-inline-block">People</h3>
                        <p>Wise Church organization which composes of pastors, leaders and other staffs.</p>
                    </div>

                </div> */}
                <Header />
                {profile?.length === 0 ? <div className='d-flex align-items-center justify-content-center'><h1 className='display-5 pe-4'>No Profile Please Profile Add</h1>
                    <a className="text-decoration-none display-5" href="http://localhost:5173/admin/profile/add" target='_blank'>Profile</a>
                </div>

                    : <div className="row gy-5">

                        {/* <div className="row gy-5 mt-auto"> */}
                        {/* <div className="row gy-5"> */}
                        {/* {PsInoArr.slice(0, 6).map(val => <PastorInfo key={val.id} title={val.prTitle} smtitle={val.prSmTitle} phone={val.phone} email={val.email} img={val.img} desc={val.prDesc} id={val.id} />)} */}
                        {/* {profiles.slice(0, 6).map(val => <PastorInfo key={val._id} title={val.name} smtitle={val.smTitle} phone={val.phone} email={val.email} img={val.image} desc={val.description} />)} */}
                        {/* {profiles.slice(0, 6).map(val => <PastorInfo key={val._id} title={val.name} smtitle={val.smTitle} phone={val.phone} email={val.email} img={val.image} desc={val.description} />)} */}
                        {/* {profiles.slice(0, 6).map(val => <PastorInfo key={val._id} title={val.name} smtitle={val.smTitle} phone={val.phone} email={val.email} img={val.image} desc={val.description} />)} */}

                        {/* {profiles?.map(val => <PastorInfo key={val._id} title={val.name} smtitle={val.title} phone={val.phone} email={val.email} img={val.profile} desc={val.description} /> */}

                        {/* {profiles?.slice(0,6).map(val */}
                        {profile?.map(val => <PastorInfo key={val._id} title={val.name} smtitle={val.title} phone={val.phone} email={val.email} img={val.profile} desc={val.description} />

                        )}
                        {/* </div> */}

                        <div className="prev-next-btns">
                            {res?.curPage > 1 ?
                            <button className='btn-next btn-prev' onClick={prevPage}>Prevest</button>
                            : null} 
                            <button className="active">{pageNumber}</button>
                            {res?.curPage < res?.totalPages ?
                            <button className='btn-next' onClick={nextPage}>NEXT</button>
                            : null}
                        </div>
                    </div>}
                {/* <h1>No Profile</h1> */}

            </section> : <LoadingBox />
            }
        </Fragment>
    )
}
//  {/* <button>2</button> */}
//                         {/* <button><NavLink to="/staffleader-next" className="nav-link">2</NavLink></button> */}
//                         {/* <button onClick={()=> <Navigate to="/staffleader-next"/>}>2</button> */}
//                         {/* <button><span>NEXT</span></button> */}
