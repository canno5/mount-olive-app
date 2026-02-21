import React, { useEffect } from 'react'
import { AdminHeader } from '../../component/header/AdminHeader';
import { BsThreeDotsVertical } from "react-icons/bs";
import { Heading } from '../../component/header/DashHead';
import { useLoading } from '../../hook/useLoading';
import { LoadingBox } from '../../component/LoadingBox';

export const Dashboard = () => {
  const loading = useLoading();
  
  useEffect(() => {
    document.querySelector('.navbar').style.display = 'none';
    document.querySelector('.topfooter-section').style.display = 'none';
  })
  return (
    <section className=''>
      {/* <div className=''> */}
      <div className='d-flex'>
        <AdminHeader />
     
        <div className="container px-0">
          <div className="conten-dashboard">
            <div className='dash-head'>
              <Heading title="Dashboard" />
                <BsThreeDotsVertical />
            </div>
            {/* <DashHead title="Dashboard"/> */}
              {loading ?
            <div className="content-info px-3">
              <div className="slider-info">
                <h3>Catagorys Inoformation</h3>
                <hr className='' />
                <tr>
                  <td className=''>Slider</td>
                  <span>:</span>
                  <td>1</td>
                </tr>
                <tr>
                  <td>Profile </td>
                  <span>:</span>
                  <td>2</td>
                </tr>
                <tr>
                  <td>News Info </td>
                  <span>:</span>
                  <td>3</td>
                </tr>
              </div>
              <div className="profile-info">
                <div className="slider-info">
                  <h3>Catagorys Inoformation</h3>
                  <hr />

                  <tr>
                    <td className=''>Slider</td>
                    <span>:</span>
                    <td>1</td>
                  </tr>
                  <tr>
                    <td>Profile </td>
                    <span>:</span>
                    <td>2</td>
                  </tr>
                  <tr>
                    <td>News Info </td>
                    <span>:</span>

                    <td>3</td>
                  </tr>
                </div>
                <div className="slider-info">
                  <h3>Catagorys Inoformation</h3>
                  <hr />
                  <tr>
                    <td className=''>Slider</td>
                    <span>:</span>
                    <td>1</td>
                  </tr>
                  <tr>
                    <td>Profile </td>
                    <span>:</span>
                    <td>2</td>
                  </tr>
                  <tr>
                    <td>News Info </td>
                    <span>:</span>

                    <td>3</td>
                  </tr>
                </div>
              </div>
              <div className="profile-info">
                <div className="slider-info">
                  <h3>Catagorys Inoformation</h3>
                  <hr />

                  <tr>
                    <td className=''>Slider</td>
                    <span>:</span>
                    <td>1</td>
                  </tr>
                  <tr>
                    <td>Profile </td>
                    <span>:</span>
                    <td>2</td>
                  </tr>
                  <tr>
                    <td>News Info </td>
                    <span>:</span>

                    <td>3</td>
                  </tr>
                </div>
                <div className="slider-info">
                  <h3>Catagorys Inoformation</h3>
                  <hr />
                  <tr>
                    <td className=''>Slider</td>
                    <span>:</span>
                    <td>1</td>
                  </tr>
                  <tr>
                    <td>Profile </td>
                    <span>:</span>
                    <td>2</td>
                  </tr>
                  <tr>
                    <td>News Info </td>
                    <span>:</span>
                    <td>3</td>
                  </tr>
                </div>
              </div>
              <div className="profile-info">
                <div className="slider-info">
                  <h3>Catagorys Inoformation</h3>
                  <hr />

                  <tr>
                    <td className=''>Slider</td>
                    <span>:</span>
                    <td>1</td>
                  </tr>
                  <tr>
                    <td>Profile </td>
                    <span>:</span>
                    <td>2</td>
                  </tr>
                  <tr>
                    <td>News Info </td>
                    <span>:</span>

                    <td>3</td>
                  </tr>
                </div>
                <div className="slider-info">
                  <h3>Catagorys Inoformation</h3>
                  <hr />
                  <tr>
                    <td className=''>Slider</td>
                    <span>:</span>
                    <td>1</td>
                  </tr>
                  <tr>
                    <td>Profile </td>
                    <span>:</span>
                    <td>2</td>
                  </tr>
                  <tr>
                    <td>News Info </td>
                    <span>:</span>
                    <td>3</td>
                  </tr>
                </div>
              </div>
            </div> : <LoadingBox/>}
          </div>
        </div> 
      </div>
      {/* // </div> */}
    </section>
  )
}
