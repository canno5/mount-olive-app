import React from 'react'
import { AdminHeader } from '../../component/header/AdminHeader'
import { BsThreeDotsVertical } from 'react-icons/bs'
import { IoIosSearch } from 'react-icons/io'
import { Heading } from '../../component/header/DashHead'
import { useNavigate } from 'react-router-dom'
import { MdDelete, MdEdit, MdFileOpen } from 'react-icons/md'
import { deleteMinistry, getMinistrys } from '../../api/serverapi'
import { useMinitry } from '../../hook/useMinit'

export const MinitriesAdmin = () => {
    const navigate = useNavigate();
    let minitry = useMinitry();
    const { pathname } = location;

    const deletMinityssss = async (id, file) => {
        try {
            console.log(file);
            let res = await deleteMinistry(id, file)
            console.log(res);
        } catch (err) {
            console.log(err);
        }

    }
    // console.log(minitry);
    //  let minitrys = getMinistrys(1);
    // console.log("Mini", minitrys);
    return (
        <section>
            <div className="d-flex">
                <AdminHeader />
                <div className='minitries-content w-100'>
                    <div className='dash-head'>
                        <Heading title="Profile" />
                        <div className='dash-icon'>
                            <IoIosSearch />
                            <button className='btn btn-warning' onClick={() => navigate(pathname + "/add")}>{pathname === '/admin/gallries' ? "Add Gallries" : "Add Minitries" } </button>
                            <BsThreeDotsVertical />
                        </div>
                    </div>
                    <div className='minitry-info'>
                        <div className='sliders-items'>
                            <table className='table'>
                                <thead className=''>
                                    <tr>
                                        <th scope="col">Ids</th>
                                        <th scope="col">Title</th>
                                        <th scope="col">Update</th>
                                        <th scope="col">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className=''>
                                    {minitry.map(val => <tr>
                                        <td scope='row'>{val._id}</td>
                                        <td>{val.title}</td>
                                        <td>{val.updatedAt}</td>
                                        <td>
                                            <div className='icon'>
                                                <button onClick={() => navigate(`/admin/ministries/detail/${val._id}`)}><MdFileOpen /></button>
                                                <button onClick={() => deleteMinistry(val._id, val.image)}><MdDelete /></button>
                                                <button onClick={() => navigate(`/admin/ministries/edit/${val._id}`)}><MdEdit /></button>
                                            </div>
                                        </td>
                                    </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
