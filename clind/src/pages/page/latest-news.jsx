import React from 'react'
import { AdminHeader } from '../../component/header/AdminHeader'
import { LoadingBox } from '../../component/LoadingBox'
import { MdDelete, MdEdit, MdFileOpen } from 'react-icons/md'
import { BsThreeDotsVertical } from 'react-icons/bs'
import { IoIosSearch } from 'react-icons/io'
import { Heading } from '../../component/header/DashHead'
import { useLoading } from '../../hook/useLoading'
import { getNews } from '../../api/serverapi'

export const Admin_News = ({title, btnTitle}) => {
    const loading = useLoading();
    const data =  getNews();
    // console.log(data);
    return (
        <section>
            <div className="d-flex">
                <AdminHeader />
                <div className='container px-0'>
                    <div className="sermon-content">
                        {/* <div className='d-flex w-100'> */}
                        <div className='dash-head'>
                            <Heading title="Latest News" />
                            {/* <h4>Dashboard</h4> */}
                            {/* <DashHead title="Dashboard" /> */}
                            <div className='dash-icon'>
                                <IoIosSearch />
                                <button className='btn btn-warning'>Add Sermon</button>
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
                                                <th>Id</th>
                                                <th>Title</th>
                                                <th>Update</th>
                                                <th>Author</th>
                                                <th>Views</th>
                                                <th>Comment</th>
                                                <th>Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                         <tr>
                                                <td>1</td>
                                                <td>Title</td>
                                                <td>c</td>
                                                <td>ca;lc</td>
                                                <td>ca</td>
                                                <td>ca</td>
                                                <td>
                                                    <div className='icon'>
                                                        <button><MdFileOpen /></button>
                                                        <button><MdDelete /></button>
                                                        <button><MdEdit /></button>
                                                    </div>
                                                </td>
                                            </tr>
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
