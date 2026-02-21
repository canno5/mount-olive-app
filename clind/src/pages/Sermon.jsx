import React, { useEffect, useState } from 'react'
import { sermonArr } from '../arrays/sermonarr'
import { SermonArticle } from '../component/article/SermonArticle'
import { morePOp, moreSer } from '../arrays/moreserarr'
import { MoreSermon } from '../component/MoreSermon'
import { useLoading } from '../hook/useLoading'
import { LoadingBox } from '../component/LoadingBox'
import { getSermons } from '../api/serverapi'
import { useNavigate, useParams } from 'react-router-dom'
import { useSermons } from '../hook/useSermons'

export const Sermon = () => {
    // const { loading, setLoading } = useLoading();
    const loading = useLoading();
    // console.log('log', loading.)
    // let [popSer, setPopSer] = useState([]);
    let [popSer, setPopSer] = useState([]);
    const [counter, setCounter] = useState(0);
    // const [pageNumber, setPageNumber] = useState(parseInt(localStorage.getItem('page') || 1));


    const [pageNumber, setPageNumber] = useState(1);
    // const [counter, setCounter] = useState(localStorage.getItem('view') || 0);
    // const [counter, setCounter] = useState(parseInt(localStorage.getItem('view')|| 0));
    // localStorage.setItem("view", counter);
    // const [counter, setCounter] = useState(parseInt(localStorage.getItem('views')) || 0);
    let filterObj = { speaker: "", topic: "", book: "", series: "" }
    // const [sermons, setSermons] = useState([]);
    // const [pageNumber, setPageNumber] = useState(1);
    // const [data, setData] = useState({});
    // console.log(sermons);
    // let { sermons, res } = useSermons(1, 6);
    let { sermons, res } = useSermons(pageNumber, 6);
    // console.log(sermons)
    // console.log("Ser", sermons)
    // console.log(res)
    function PopularSermon() {
        for (let i = 0; i < sermons.length; i++) {
            // console.log(sermons[i].views);
            if (sermons[i]?.views > (sermons[i + 1]?.views)) {
                // setPopSer(sermons[i]);
                // sermons.a
                // popSer?.push(sermons[i])
                // console.log('View ', sermons[i]);
            }
        }
    }
    // console.log(popSer);

    // let poplar_ser  = sermons.filter(val=> val.views > val.views)
    // console.log(poplar_ser);
    // console.log(sermons.);
    // console.log(sermons);
    // console.log(res);
    // console.log(sermons);
    // console.log(res);

    // const [filter, setFilter] = useState({});
    const [filter, setFilter] = useState(filterObj);
    const navigate = useNavigate();
    const { id } = useParams();
    // console.log(id);

    // const comments = use
    // let counter = 0;
    // const [pageNumber, setPageNumber] = useState(id);
    //    console.log(sermons);
    // const [pageNumber, setPageNumber] = useState(id || 1);
    // const [pageNumber, setPageNumber] = useState(localStorage.getItem('page') || 1);

    const getSermonData = async () => {
        if (!id) {
            // const res = await getSermons(pageNumber, 10);
            // setSermons(res.data.msg)
            // setData(res.data);
        } else {
            // const res = await getSermons(id);
            // setSermons(res.data.msg)
            // setData(res.data);
        }
        // console.log(res);
    }
    // console.log(sermons);
    useEffect(() => {
        // getSermonData();
        setCounter(counter + 1);
        // PopularSermon();
        // setCounter(localStorage.getItem("counter"));
    }, [pageNumber]);
    // }, [pageNumber, id]);
    const mostPoP = () => {
        document.getElementById('sermon-tab-1').style.display = "none";
        document.getElementById('sermon-tab').style.display = "block";

        document.getElementById("most-rec").classList.remove("active");
        document.getElementById("most-pop").classList.add("active");

    }
    const mostRec = () => {
        document.getElementById("most-rec").classList.add("active");
        document.getElementById("most-pop").classList.remove("active");
        document.getElementById('sermon-tab-1').style.display = "block";
        document.getElementById('sermon-tab').style.display = "none";

    }
    // const btnarr = [1, 2, 3];
    // console.log(data);
    const prevPage = () => {
        loadingFunc()
        if (pageNumber > 1) {
            setPageNumber(pageNumber - 1);
            navigate(`/sermon/page/${pageNumber - 1}`);
        }
        // pageNumber > 1 ? setPageNumber(pageNumber - 1) : null;

    }
    const loadingFunc = () => {
        loading.setLoading(false);
        setTimeout(() => {
            loading.setLoading(true);
        }, 1000);

    }
    // console.log("Res", res)
    const nextPage = () => {
        //   setTimeout(() => {
        //     loading.setLoading(true);
        // }, 1000);
        loadingFunc()
        // loading.setLoading(false)
        // setTimeout(() => {
        //     loading.setLoading(false)
        // }, (2000));
        // if (res.curPage < res.totalPages) {
        // if (res.curPage > res.totalPages) {
        // if (res.curPage > 0) {
        setPageNumber(pageNumber + 1);
        navigate(`/sermon/page/${pageNumber + 1}`);

        // setLoading(true);
        // setTimeout(() => {
        //     setLoading(false);
        // }, 3000);
        // localStorage.setItem('page', pageNumber)
        // navigate(`/sermon/page/${pageNumber}`);
        // navigate(`/sermon/page/${pageNumber + 1}`);
        // }
        // console.log('s');
        // data.curPage < data.totalPages ? setPageNumber(pageNumber + 1) : pageNumber;
        // navigate(`/sermon/page/${pageNumber}`)
        // navigate(`/sermons/page/${pageNumber}`)
        // navigate(`/sermon/page/${2}`)
        // console.log(pageNumber);
        // () => navigate(`/sermon/page/${2}`)
    }
    // let obj  = {

    // }
    const InputEvent = (e) => {
        let { value, name } = e.target;
        // console.log(value);
        setFilter({ ...filter, [name]: value });
        // console.log(name);

    }

    let dataSub = (e) => {
        e.preventDefault()
        // console.log(filter);
        // let filterData = sermons.filter(val=> val.book === filter.book);
        // let filterData = sermons.filter(val=> console.log(val.book));
        // console.log(filterData);

    }
    // localStorage.setItem("counter", counter);
    // console.log(counter);
    // console.log(obj.res.curPage);
    return (
        // loading ? <>
        loading.loading ? <>
            <div className="flter-sermon">
                <div className="filter-inner">
                    <form onSubmit={dataSub}>
                        <div className="filter-box">
                            <i className="fas fa-user-circle"></i>
                            <select onChange={InputEvent} name='speaker'>
                                <option value="speacker" selected>Speacker</option>
                                <option value="all">All</option>
                                <option value="ps-munner">Ps.Munner</option>
                                <option value="ps-aric">Ps.Aric</option>
                                <option value="ps-javed">Ps.Javed</option>

                            </select>
                        </div>
                        <div className="filter-box">
                            <i className="fas fa-file-alt"></i>
                            <select onChange={InputEvent} name='topic'>
                                <option value="topic" selected>Topic</option>
                                <option value="all">All</option>
                                <option value="calling">Calling</option>
                                <option value="christan-living">Christan Living</option>
                                <option value="giving">Giving</option>

                            </select>
                        </div>
                        <div className="filter-box">
                            <i className="fas fa-book"></i>
                            <select onChange={InputEvent} name='book'>
                                <option value="book" selected>Book</option>
                                <option value="all">All</option>
                                <option value="1-corinthians">1-corinthians</option>
                                <option value="james">James</option>
                                <option value="psalms">Psalms</option>

                            </select>
                        </div>
                        <div className="filter-box">
                            <i className="fas fa-copy"></i>
                            <select onChange={InputEvent} name='series'>
                                <option value="series" selected>Series</option>
                                <option value="all">All</option>
                                <option value="calling">Calling</option>
                                <option value="redemption">Redemption</option>

                            </select>
                        </div>
                        <button type="submit" className="btn-mail-box btnfilterwid">Filter</button>

                    </form>
                </div>
            </div>
            <section className="discover-section my-5">
                <div>
                    <div className="sermon-bars">
                        <div className="serartmount">
                            <div className="home-staff-link">
                                <ul>
                                    <li><a href="#">Home</a></li>
                                    <i className="fa-sharp fa-solid fa-chevron-right"></i>
                                    <li><a href="#">Sermons</a></li>
                                </ul>
                                <h3 className="sermon-heading">Sermon Archive</h3>
                                <p className="mb-0">Recent Sermons Preached by Mount Olive Minitries Pastors and Preachers.</p>
                            </div>
                            <div className="row gy-4">
                                {/* {sermons.slice(0, 6).map(val => <SermonArticle key={val._id} title={val.name} img={val.image} author={val.author} date={val.update?.substring(0, 10)} comment={val.comments} */}
                                {sermons.map(val => <SermonArticle key={val._id} title={val.name} img={val.image} author={val.author} date={val.update?.substring(0, 10)} comment={val.comments}
                                    desc={val.description} view={val.views} />
                                )}
                            </div>
                        </div>
                        <div className="sidebar-wrapper-outer">
                            <div className="widget-area-right">
                                <aside id="carbon_fields_wise_subside_widget-5">
                                    <div className="widget-titlle">
                                        <h2 className="">SUBSCRIBE TO MOUNT OLIVE</h2>
                                    </div>
                                    <div className="subscribe-box">
                                        <span>Get updated from the latest posts straight to your mailbox!</span>
                                        <form action="" method="post">
                                            <div className="mb-3">
                                                <input type="email" placeholder="Enter Email Address" className="form-controls"
                                                    id="" name="sub-email" />
                                            </div>
                                            <button type="submit" className="btn-mail-box">Submit</button>
                                        </form>
                                    </div>
                                </aside>
                                <aside className="newevents-list position-sticky">
                                    <div className="event-title d-flex justify-content-between">
                                        <a href="#" className="active" id="most-pop" onClick={mostPoP}>Most Popular</a>
                                        <a href="#" className="" id="most-rec" onClick={mostRec}>Most Recent</a>
                                    </div>
                                    <div className="custom-post sermon-post" id="sermon-tab">
                                        {/* {moreSer.map(val => <MoreSermon key={val.id} title={val.title} img={val.img} date={val.date} />)} */}
                                        {sermons.slice(0, 4).map(val => <MoreSermon key={val._id} title={val.name} img={val.image} date={val.update.substring(0, 10)} />)}
                                    </div>
                                    <div className="custom-post sermon-post" id="sermon-tab-1">
                                        {/* {morePOp.map(val => <MoreSermon key={val.id} title={val.title} img={val.img} date={val.date} />)} */}
                                        {sermons.slice(0, 4).map(val => <MoreSermon key={val._id} title={val.name} img={val.image} date={val.update.substring(0, 10)} />)}

                                    </div>
                                </aside>
                            </div>
                        </div>

                    </div>
                    <div className="prev-next-btns mt-5">
                        {res.curPage > 1 ?
                        <button className='btn-next btn-prev' onClick={prevPage}>Prevest</button>
                        :null}
                        {/* } */}
                        {/* <button className="active">{pageNumber}</button> */}
                        {/* {btnarr.map(val=>
                        <button className="active">{!id ? pageNumber : id}</button>
                        )} */}

                        {/* code */}
                        {/* <button className="active">{!id ? pageNumber : id}</button> */}
                        <button className="active">{pageNumber}</button>

                        {/* <button className="active">{!pageNumber ? pageNumber : id}</button> */}


                        {/* <button className="active">{!id ? pageNumber : id}</button> */}

                        {/* <button className="active">{pageNumber}</button> */}
                        {/* <button onClick={() => navigate(`/sermon/page/${2}`)}>2</button> */}
                        {/* <button className='btn-next' onClick={() => navigate("/staffleader-next")}><span>NEXT</span></button> */}

                        {/* {obj.res.curPage < obj.res.totalPages ? */}

                        {/* {res.curPage > res.totalPages ? */}
                        
                        {/* {res.curPage < res.totalPages ?  */}
                        {res.curPage <= res.totalPages ? 
                        <button className='btn-next' onClick={nextPage}>NEXT</button>
                        : null}

                    </div>
                </div>
                {/* <div className="prev-next-btns my-5">
                        <button className="active">1</button>
                        <button>2</button>
                        <button><span>NEXT</span></button>
                    </div> */}
                {/* </div> */}
            </section>
        </> : <LoadingBox />

    )
}
