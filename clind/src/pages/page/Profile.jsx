import React, { useEffect, useState } from 'react'
import { AdminHeader } from '../../component/header/AdminHeader'
import { LoadingBox } from '../../component/LoadingBox'
import { Heading } from '../../component/header/DashHead'
import { MdDelete, MdFileOpen } from "react-icons/md";
import { MdEdit } from "react-icons/md";
import { BsThreeDotsVertical } from "react-icons/bs";
import { IoIosSearch } from 'react-icons/io'
import { useNavigate } from 'react-router-dom'
import { useLoading } from '../../hook/useLoading';
import { deleteProfile } from '../../api/serverapi';
import { useProfile } from '../../hook/useProfile';

export const Profile = () => {
  const loading = useLoading();
  const navigate = useNavigate();
  // const [data, setData] = useState({});
  // let profiles = useProfile(0, 50);

  let {profile} = useProfile(1,100);
  // console.log("Data", profile);


  // const getData = async () => {
  //   let res = await useProfile(1, 50);
  //   // console.log(res);
  //   setData(res.data);
  // }
  // console.log(data);
  // console.log("Error ", data.msg);
  // console.log("Error "+ data.msg);


  // useEffect(() => {
  //   getData();
  // }, [])
  // let maxVal = undefined;
  // for (let i = 0; i < profiles.length; i++) {
  //   maxVal = i;
  //   for (let j = 0; j < profiles.length; j++) {
  //     if (profiles[j].name < profiles[maxVal].name) {
  //       maxVal = j;
  //     }
  //     console.log("i");
  //     // let temp = profiles[j].name;
  //     // profiles[j].name = profiles[maxVal].name;
  //     // profiles[maxVal].name = temp;
  //     // profiles[maxVal].name = profiles[]
  //   }
  //   let temp = profiles[i].name;
  //   profiles[i].name = profiles[maxVal].name;
  //   profiles[maxVal].name = temp
  //   // let temp = profiles[i].name;
  //   // profiles[i].name = profiles[maxVal].name;
  //   // profiles[maxVal].name = temp;

  // }
  // for (let i = 0; i < profiles.length; i++) {
  //   for (let j = 0; j < profiles.length; j++) {
  //     // console.log(profiles[i].name);
  //     // if(profiles[i].name ?? 'undefine' > profiles[i+1].name ?? 'undefined'){
  //     if (profiles[j]?.name > profiles[j + 1]?.name || profiles[j]?.email > profiles[j + 1]?.email) {
  //       // if (profiles[j]?.name > profiles[j + 1]?.name) {
  //       let temp = profiles[j].name;
  //       let temp_2 = profiles[j].email;
  //       profiles[j].name = profiles[j + 1].name;
  //       profiles[j].email = profiles[j + 1].email;
  //       profiles[j + 1].name = temp;
  //       profiles[j + 1].email = temp_2;
  //     }
  //     // console.log('i');
  //   }
  // }
  // console.log(profiles);
  // console.log(loading.valueOf());
  // let loading = false;
  return (
    <section>
      <div className="d-flex">
        <AdminHeader />
        <div className="container px-0">
          <div className="conten-dashboard">
            {/* <div className='d-flex w-100'> */}
            <div className='dash-head'>
              <Heading title="Profile" />
              {/* <h4>Dashboard</h4> */}
              {/* <DashHead title="Dashboard" /> */}
              <div className='dash-icon'>
                <IoIosSearch />
                <button className='btn btn-warning' onClick={() => navigate('/admin/profile/add')}>Add Profile</button>
                <BsThreeDotsVertical />
              </div>
            </div>
            {loading ?
              <div className='content-info'>
                <div className='sliders-items'>
                  <table>
                    {/* <div className="filter"></div> */}
                    <thead className=''>
                      <tr>
                        <th>Id</th>
                        <th>Name</th>
                        <th>Title</th>
                        <th>Phone</th>
                        <th>Email</th>
                        <th>Update</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                    {!profile ? <h1>Sorry Not Profiles Addition So Please File before Addtion</h1> : null}
                      {profile?.map(val => <tr key={val._id}>
                        <td>{val._id}</td>
                        <td>{val.name}</td>
                        <td>{val.title}</td>
                        <td>{val.phone}</td>
                        <td>{val.email}</td>
                        <td>{val.updatedAt.substring(0, 10)}</td>
                        <td>
                          <div className='icon'>
                            <button onClick={() => navigate('/admin/profile/detail/' + val._id)}><MdFileOpen /></button>
                            <button onClick={() => deleteProfile(val._id)}><MdDelete /></button>
                            <button onClick={() => navigate('/admin/profile/edit/' + val._id)}><MdEdit /></button>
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
    </section>
  )
}
