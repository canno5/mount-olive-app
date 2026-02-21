import React, { useEffect } from 'react'
import { AdminHeader } from '../../component/header/AdminHeader'
import { LoadingBox } from '../../component/LoadingBox'
import { BsThreeDotsVertical } from 'react-icons/bs'
import { IoIosSearch } from 'react-icons/io'
import { Heading } from '../../component/header/DashHead'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { getProduct } from '../../api/serverapi'
import { MdDelete, MdEdit, MdFileOpen } from 'react-icons/md'
import { ProductData } from './ProductData'

export const Product = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);

  const getProductApi = async () => {
    const res = await getProduct(1, 50);
    // console.log(res);
    setProducts(res.data.msg);
    // console.log(res);
  }
  useEffect(() => {
    getProductApi();
  }, []);
  // https://fakestoreapi.com/products
  console.log(products);
  return (
    <section>
      <div className="d-flex">
        <AdminHeader />
        <div className="container px-0">
          <div className="conten-dashboard">
            {/* <div className='d-flex w-100'> */}
            <div className='dash-head'>
              <Heading title="Product" />
              {/* <h4>Dashboard</h4> */}
              {/* <DashHead title="Dashboard" /> */}
              <div className='dash-icon'>
                <IoIosSearch />
                <button className='btn btn-warning' onClick={() => navigate('/admin/product/add')}>Add Products</button>
                <BsThreeDotsVertical />
              </div>
            </div>
            <div className='content-info'>
              <div className='sliders-items'>
                <table>
                  <thead className=''>
                    <tr>
                      <th>Id</th>
                      <th>Title</th>
                      <th>Status</th>
                      <th>Quantity</th>
                      <th>Price</th>
                      <th>Catagory</th>
                      <th>Update</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map(val=> <ProductData key={val._id} id={val._id} title={val.title} status={val.status} catagory={val.catagory} update={val.updatedAt.substring(0,10)} quantity={val.quantity} price={val.price} img={val.image}/>)}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
