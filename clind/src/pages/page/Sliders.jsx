import React, { useEffect, useState } from 'react'
import { Heading } from '../../component/header/DashHead'
import { AdminHeader } from '../../component/header/AdminHeader'
import { BsThreeDotsVertical } from "react-icons/bs";
import { IoIosSearch } from "react-icons/io";
import { useNavigate } from 'react-router-dom';
import { useLoading } from '../../hook/useLoading';
import { LoadingBox } from '../../component/LoadingBox';
import { MdDelete, MdFileOpen } from "react-icons/md";
import { MdEdit } from "react-icons/md";
import { deleteCarasouel, deleteSlider, getCarasouelServer, getSlider } from '../../api/serverapi';
export const Sliders = () => {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  let loading = useLoading();
  const {pathname} = location;
  const sliders = getSlider();
  let carasouels = getCarasouelServer();
  // console.log("Slider", sliders);
  useEffect(() => {
    pathname === '/admin/carasouel' ? setData(carasouels) : setData(sliders)
  // }, []);
  }, [loading]);
  // }, [sliders]);
  return (
    <div className='d-flex'>
      <AdminHeader />
      <div className="container px-0">
        <div className="conten-dashboard">
          {/* <div className='d-flex w-100'> */}
          <div className='dash-head'>
            <Heading title="Sliders" />
            {/* <h4>Dashboard</h4> */}
            {/* <DashHead title="Dashboard" /> */}
            <div className='dash-icon'>
              <IoIosSearch />
              
          <button className='btn btn-warning' onClick={() =>{pathname === "/admin/carasouel" ? navigate('/admin/carasouel/addition') 
               : navigate('/admin/slider/addition')}}>Add Sliders</button>

              <BsThreeDotsVertical />
            </div>
          </div>
          {loading.loading ?
            <div className='content-info'>
              <div className='sliders-items'>
                <table>
                  <thead className=''>
                    <tr>
                      <th>No</th>
                      <th>Title</th>
                      {pathname == '/admin/carasouel' ? null :<th>Type</th>}
                      <th>Status</th>
                      <th>Update</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {/* {pathname === '/admin/carasouel' ? '' : ''}  */}
                    {/* {pathname === '/admin/carasouel' ?  */}
                   {data.map(val => <tr key={val._id}>
                      <td>{val._id}</td>
                      <td>{val.title}</td>
                      {pathname == '/admin/carasouel' ? null :<td>{val.short_title}</td>}
                      <td>{val.status}</td>
                      <td>{val.updatedAt.substring(0,10)}</td>
                      <td>
                        <div className='icon'>
                          <button onClick={() => navigate(`/admin/carasouel/${val._id}`)}><MdFileOpen /></button>
                          {/* <button onClick={deleteSliders(val._id)}><MdDelete /></button> */}
                          {/* <button onClick={deleteSlider(val._id)}><MdDelete /></button> */}
                          <button onClick={pathname == '/admin/sliders' ? ()=> deleteSlider(val._id) : () => deleteCarasouel(val._id) }><MdDelete /></button>
                          {/* <button onClick={() => deleteSliderFunc(val._id)}><MdDelete /></button> */}
                          {/* <button onClick={()=>updateSlider(val._id)}><MdEdit /></button> */}
                          {/* <button onClick={() => navigate(`/admin/carasouel/edit/${val._id}`)}><MdEdit /></button> */}
                          <button onClick={() => pathname === '/admin/carasouel' ? navigate(`/admin/carasouel/edit/${val._id}`) : navigate(`/admin/slider/edit/${val._id}`)}><MdEdit /></button>
                        </div>
                      </td>
                    </tr>)}
            
                  </tbody>
                </table>
              </div>
            </div> : <LoadingBox />}
        </div>
      </div>
    </div>
  )
}
