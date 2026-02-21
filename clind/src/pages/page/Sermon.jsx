import React, { useEffect } from 'react'
import { AdminHeader } from '../../component/header/AdminHeader'
import { LoadingBox } from '../../component/LoadingBox'
import { MdDelete, MdEdit, MdFileOpen } from 'react-icons/md'
import { BsThreeDotsVertical } from 'react-icons/bs'
import { IoIosSearch } from 'react-icons/io'
import { Heading } from '../../component/header/DashHead'
import { useLoading } from '../../hook/useLoading'
import { useLocation, useNavigate } from 'react-router-dom'
import { deleteSermon, getNews, getSermons, deleteNews, getEvent, deleteEvent, getBlog, deleteBlog } from '../../api/serverapi'
import { useState } from 'react'
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useBlogs } from '../../hook/useBlog'
import { useSermons } from '../../hook/useSermons'
import { useNews } from '../../hook/useNews'
import { useEvents } from '../../hook/useEvents'
export const SermonAdmin = () => {
  const loading = useLoading();
  const navigate = useNavigate();
  // const [sermons, setSermons] = useState([]);
  // const [blogs, setBlogs] = useState([]);
  // const [news, setNews] = useState([]);
  // const [event, setEvent] = useState([]);
  const [view, setView] = useState(0);
  const [page, setPage] = useState(0)
  const {sermons} = useSermons(page,50);
  // console.log(sermons);
  // const [pageNumber, setPageNumber] = useState(1);
  // const getSermonData = async () => {
  //   // const res = await getSermons(pageNumber, 50);
  //   const res = await getSermons(1, 50);
  //   setSermons(res.data.msg)
  //   // console.log(res);
  // }
  // const getNewData = async () => {
  //   const res = await getNews(1);
  //   // console.log(res);
  //   setNews(res.data.msg)
  //   // console.log(data);
  // }
  let {news} = useNews(1,50);
  let blogs = useBlogs();
  let event = useEvents();




  // console.log(news);
  // const getEventData = async () => {
  //   const res = await getEvent(1, 50);
  //   setEvent(res.data.msg);
  // }
  // console.log(event);
  // console.log(blogs);
  // blogss.then(data=>{
  //   console.log(data);
  // })
  // console.log(blogs);
  // console.log(news);
  // console.log(news);
    // console.log(sermons);


  const deleteMsg = () => {
    loading.setLoading(true);
    // console.log(loading.loading);
    setTimeout(() => {
      loading.setLoading(false);
    }, 1000);

    // deleteSermon();

  }
  // useEffect(() => {
    // getSermonData();
    // getNewData();
    // getEventData();
    // setView(view+1)
  // }, []);
  // localStorage.setItem('view', view);
  // }, [loading]);
  const { pathname } = useLocation();
  // console.log(pathname);

  const getCurrentTime = () => {
    var currentTime = new Date();
    var date = currentTime.getDate();
    var monthe = currentTime.getMonth() + 1;
    // var year = currentTime.getFullYear();
    // console.log(`${date}/${monthe}/${year}`);
    let month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    let m = month[currentTime.getMonth()];
    // console.log(currentTime.getMonth() + 1);
    // let m =  month[currentTime.getMonth()] = "Can";
    console.log(m);
    let hours = currentTime.getHours();
    let mins = currentTime.getMinutes();

    // console.log(hours + ":"+ mins);
    let period = "AM";
    if (hours > 11) {
      let period = "PM";
      if (hours > 12) hours -= 12; //12 1 2 12 ke bad 13 na aye
    } if (mins < 10) {
      mins = "0" + mins;
    }
    // console.log(`${date}/${monthe}`);
    // console.log(`${date}/${m}`);
    return `${m} ${date} | ${hours}:${mins}${period}`;
  }
  // getCurrentTime();
  // console.log(sermons);

  return (
    <section>
      <div className="d-flex">
        <AdminHeader />
        <div className='container px-0'>
          <div className="sermon-content">
            {/* <div className='d-flex w-100'> */}
            <div className='dash-head'>
              <Heading title="Profile" />
              {/* <h4>Dashboard</h4> */}
              {/* <DashHead title="Dashboard" /> */}
              <div className='dash-icon'>
                <IoIosSearch />
          <button className='btn btn-warning' onClick={() => pathname === '/admin/sermon' ? navigate('/admin/sermon/add') : pathname === "/admin/event" ? navigate("/admin/event/add") : pathname === "/admin/blogs" ? navigate('/admin/blog/add') : navigate('/admin/news/add')}>Add {pathname === '/admin/sermon' ? 'Sermon' : pathname === "/admin/event" ? "Event"  : pathname === '/admin/blogs' ? "Blog"  : "News"}</button>
                <BsThreeDotsVertical />
              </div>
            </div>
            {loading.loading ?
              <div className='content-info'>
                <div className='sliders-items'>
                  <table>
                    {/* <div className="filter"></div> */}
                    <thead className=''>
                      <tr>
                        <th>Ids</th>
                        <th>Title</th>
                        <th>Update</th>
                        {pathname === '/admin/event' ? <th>Week</th> : null}
                        {pathname === '/admin/event' ? <th>Time</th> : null}
                        <th>Author</th>
                        <th>Topic</th>
                        <th>Book</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {/* {data.msg ?? <h1>Error</h1>} */}
                      {/* {console.log(data)} */}
                      {/* {location.pathname === '/admin/sermon' ? */}
                      {location.pathname === '/admin/sermon' ?
                        sermons.map(val => <tr>
                          <td>1</td>
                          <td>{val.name}</td>
                          {/* <td>{val.update.substring(0, 10)}</td> */}
                          <td>{val.update}</td>
                          <td>{val.author}</td>
                          <td>{view}</td>
                          <td>{val.comments.length}</td>
                          <td>
                            <div className='icon'>
                              <button onClick={() => navigate(`/admin/sermon/detail/${val._id}`)}><MdFileOpen /></button>
                              {/* <button onClick={deleteMsg}><MdDelete /></button> */}
                              <button onClick={() => deleteSermon(val._id)}><MdDelete /></button>
                              <button onClick={() => navigate('/admin/sermon/edit/' + val._id)}><MdEdit /></button>
                              {/* navigate('/admin/sermon/add') */}
                            </div>
                          </td>
                        </tr>)
                        : pathname === "/admin/latest-news" ? news?.map(val => <tr>
                          <td>{val._id}</td>
                          <td>{val.name}</td>
                          {/* <td>{val.update.substring(0, 10)}</td> */}
                          <td>{val.update}</td>
                          <td>{val.author}</td>
                          <td>{view}</td>
                          <td>{val.comment}</td>
                          <td>
                            <div className='icon'>
                              <button onClick={() => navigate(`/admin/news/detail/${val._id}`)}><MdFileOpen /></button>
                              <button onClick={() => deleteNews(val._id)}><MdDelete /></button>
                              <button onClick={() => navigate(`/admin/news/edit/${val._id}`)}><MdEdit /></button>
                            </div>
                          </td>
                        </tr>) : pathname === '/admin/blogs'? blogs?.map(val => <tr>
                          <td>1</td>
                          <td>{val.name}</td>
                          {/* <td>{val.update.substring(0, 10)}</td> */}
                          <td>{val.update}</td>
                          <td>{val.author}</td>
                          <td>{val.views}</td>
                          <td>{val.comment?.length}</td>
                          <td>
                            <div className='icon'>
                              <button onClick={() => navigate(`/admin/blog/detail/${val._id}`)}><MdFileOpen /></button>
                              <button onClick={() => deleteBlog(val._id)}><MdDelete /></button>
                              <button onClick={() => navigate(`/admin/blog/edit/${val._id}`)}><MdEdit /></button>
                            </div>
                          </td>
                        </tr>) : event.map(val => <tr>
                          <td>{1}</td>
                          <td>{val.name}</td>
                          <td>{val.update.substring(0, 10)}</td>
                          <td>{val.author}</td>
                          <td>{val.week}</td>
                          <td>{val.startTime}</td>
                          <td>{val.view}</td>
                          <td>{val.comment}</td>
                          <td>
                            <div className='icon'>
                              <button onClick={() => navigate(`/admin/event/detail/${val._id}`)}><MdFileOpen /></button>
                              <button onClick={() => deleteEvent(val._id)}><MdDelete /></button>
                              <button onClick={() => navigate(`/admin/event/edit/${val._id}`)}><MdEdit /></button>
                            </div>
                          </td>
                        </tr>)}
                    </tbody>
                  </table>
                  <div className="next-prev">
                    <div className='paginate'>
                      <button onClick={()=> page > 0 ?  setPage(page -1) : page} title='Prevest'><FaChevronLeft /></button>
                      <p>{page}</p>
                      <button onClick={()=> setPage(page + 1)} title='Next'><FaChevronRight /></button>
                    </div>
                    {/* <div> */}
                    <p className='fs-6'>Pages {page}</p>
                    {/* </div> */}

                  </div>
                </div>
              </div> : <LoadingBox />}
          </div>
        </div>
      </div>
    </section>
  )
}
