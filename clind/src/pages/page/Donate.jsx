import React, { useEffect, useState } from 'react'
import { AdminHeader } from '../../component/header/AdminHeader'
import { HiOutlineDotsVertical } from "react-icons/hi";
import { donateDataGet } from '../../api/serverapi';
import { Navigate, NavLink, useNavigate } from 'react-router-dom';
import { BiDetail } from "react-icons/bi";
import { MdDelete, MdFileOpen } from "react-icons/md";
import { MdEdit } from "react-icons/md";
import { MdOutlinePayment } from "react-icons/md";
import { RxCross2 } from "react-icons/rx";
export const DontePage = () => {
  const [donateApi, setDonateApi] = useState([]);
  const [totalDonate, setTotal] = useState(null);
  const [responce, setResponce] = useState(undefined);
  const donateArr = [
    { id: 1, title: "Today", amoumt: "$500.00", ratio: "$5.25%", msg: "Today" },
    { id: 2, title: "This Month", amoumt: "$500.00", ratio: "$5.25%", msg: "Than Last Month" },
    { id: 3, title: "Total", amoumt: "$" + totalDonate + ".00", ratio: "$5.25%", msg: "Total Donation" }
  ]
  // let res;
  const apiData = async () => {
    // res = await donateDataGet(50);
    const res = await donateDataGet(50);
    setResponce(res);
    setDonateApi(res.data.msg);
  }
  function slectSort(data) {
    let midVal = undefined;
    for (let i = 0; i < data.length; i++) {
      // for (let j = 0; j < data.length; j++) {
      for (let j = i+1; j < data.length; j++) {
        if (data[i].fname > data[midVal].fname) {
          midVal = j;
        }
      }
      let temp = data[i].fname;
      data[i].fname = data[midVal].fname;
      data[midVal].fname = temp
      // console.log(data[i]);
    }

  }
  // console.log(donateApi);

  const showBox = () => {
    document.querySelector('.search-box').style.display = "flex";
    // document.querySelector('.search-box').style.visibility = "visible";
    // document.querySelector('.search-box').style.transition = "1s";
    // document.querySelector('.search-box').classList.add("tras");

    document.querySelector('.form-select').style.display = "none";
    document.getElementById("searchBox").focus();
    // alert("al")
  }
  const searchBox = () => {
    //  console.log('key up');
    const searchVal = document.getElementById("searchBox").value.toLowerCase();
    // let seachval = searchVal.value.toLowerCase();
    for (let i = 0; i < donateApi.length; i++) {
      // let elem = donateApi[i].fname.toLowerCase();
      // if (elem === searchVal.toLowerCase()) {
      if (donateApi[i].fname.toLowerCase() === searchVal) {
        // console.log('true');
        // console.log(i);
        // return i;
        // let filterData = donateApi[i].fname === searchVal;
        // console.log(donateApi[i]);
        // let filterData = donateApi.filter(val=> val.fname.toLowerCase() === searchVal.toLowerCase());
        let filterData = donateApi.filter(val => val.fname.toLowerCase() === searchVal);
        // console.log(filterData);
        setDonateApi(filterData);
        // document.getElementById("not-found").style.display = "none";
      } else {
        if (!searchVal) {
          // setDonateApi(responce.data.msg);
        }
        // setDonateApi(responce.data.msg);
        // document.getElementById("not-found").style.display = "block";
        // console.log(donateApi[i]);
        // console.log('false');
        // setDonateApi(donateApi[i]);
        // let donate = donateApi;
        // setDonateApi(donate);
        // setDonateApi(responce.data.msg);
      }

    }
    // console.log(-1);
    return -1;

  }

  // console.log(donateApi);

  const detailBox = (id) => {
    // alert("can")
    // const detBox = document.querySelector(".donate-list");
    const detBox = document.querySelectorAll(".donate-list");
    // console.log(detBox);


    // document.querySelector(".droplist").style.display = "block";
    // detBox.style.display = "block";
    detBox.forEach(val => {
      if (val.id == id) {

        val.style.display = "block";
        // val.style.visibility = "visible";
        // val.style.clipPath = "inset(0% 0% 0% 0%)";
        // val.style.clipPath = "circle(150% at 0% 0%)";

      } else {
        val.style.display = "none";
        // val.style.clipPath = "circle(0% at 0% 0%)";
        // val.style.clipPath = "inset(0% 100% 0% 0%)";
        // val.style.visibility = "hidden";
      }
    });

    // detBox.style.visibility = "visible";

    // detBox.style.top = '50px'

    // const detBox = document.querySelectorAll(".droplist");
    // const listBox = document.querySelectorAll(".item");
    // listBox.filter(val=> val.id == id);
    // detBox.style.display = "block";
    // console.log(listBox);
    // console.log(id);
    // listBox.forEach(list => {
    //   if (list.id == id) {
    //     // console.log('one time');
    //     detBox.forEach(box => {
    //       box.style.display = "block";

    //     })


    //   }
    //   // console.log(val.id);
    // })
    // console.log(detBox);
    // detBox.style.display = "block";
    // detBox.forEach(val => {
    //   val.style.display = "block";

    // })






    // listBox.forEach(vals => {
    //   detaiBox.forEach(val => {
    //     if (vals.id == id) {
    //       console.log('true');
    //       val.style.display = "block";
    //     }

    //   })



    // alert("canno")
    // if (val.id == id) {
    //   // console.log('true');
    //   // detaiBox.classList.add('d-block')
    //   detaiBox.style.display = "block";
    // } else {
    //   // console.log('false');
    //   detaiBox.style.display = "none";
    // }
    // console.log(val.id);
    // })

    // console.log(listBox);


    // listBox.forEach(val=>{
    //   console.log(val);
    // if(val.id == id){
    //   console.log('true');
    //   val.style.visibility = "visible";
    // }else{

    // }
    // }

    // val.datasetid = id;
    // if() 
    // })  
    // donateApi.map(val=>{
    //   for (let i = 0; i < listBox.length; i++) {
    //     listBox[i].datasetId = val._id;
    //   }
    //   // console.log(val);
    // })
    // document.querySelectorAll('.donate-list').forEach(val => val.dataset.id = val._id);
    // document.querySelectorAll('.donate-list').forEach(val =>{
    //   val.style.display = "block"
    // });
    // const listBox = document.querySelectorAll(".donate-list");
    // // listBox.style.display = "block";
    // // listBox.forEach(val=>{
    //   // console.log(val);
    //   // val.style.display = "block";
    // })

    // console.log(id);

    // console.log(id);
    // alert("id")
    // const data =  donateApi.map(val=> val._id === id);
    // console.log(data);
    // if(data){
    //   // document.querySelectorAll('.donate-list').forEach(val=> val.style.display = "block");
    // const btnDetail = document.getElementById("donate-detail");
    // }
    // if(data){
    //   const elem  = document.createElement("h1");
    //   elem.textContent = "Hello World";
    //   elem.classList.add("h1");
    //   btnDetail.appendChild(elem);

    //   // console.log('true');
    // }
    // table-rows
  }

  useEffect(() => {
    apiData();
    let totalDonate = 0;
    for (let i = 0; i < donateApi.length; i++) {
      totalDonate += parseInt(donateApi[i].donate);
    }
    setTotal(totalDonate);
    slectSort(donateApi);
  }, []);

  // console.log(donateApi);

  const showDetailBox = () => {
    // visibility
    document.querySelector('.detail-dashboard').style.visibility = "visible"
  }
  const navigate = useNavigate();

  return (
    <section className=''>
      <div className="d-flex bg-light">
        <AdminHeader />
        <div className="container">
          <section className="content-dashboard position-relative">
            {/* <div className='donate-parent-box'> */}
            <div className="donate-header">
              <div className='donatesearch-box'>
                <select className="form-select form-select-md" aria-label=".form-select-lg example">
                  <option value="month" selected>This Month</option>
                  <option value="day">Today</option>
                </select>
                <div className="search-box">
                  {/* <form class="d-flex"> */}
                  {/* <input className="form-control me-3" type="search" placeholder="Search" aria-label="Search" id='searchBox' onKeyUp={searchBox} /> */}
                  {/* <input className="form-control me-3" type="search" placeholder="Search" aria-label="Search" id='searchBox' onChange={searchBox} /> */}
                  <button><i className="fas fa-search"></i></button>
                  <input className="form-control" type="search" placeholder="Search" aria-label="Search" id='searchBox' />
                  <button className="btn btn-success" onClick={searchBox}>Search</button>
                  {/* </form> */}
                </div>
              </div>
              <div className="ad-searchIcon">
                <a href="#" onClick={showBox}><i className="fas fa-search"></i></a>
                <a href="#"><i className="fas fa-envelope"></i></a>
              </div>
            </div>
            <div className="donate-boxing">
              {donateArr.map(val => <div key={val.id} className="donatebox w-100">
                <div className="d-flex justify-content-between align-items-center">
                  <a href="#" className='nav-link text-light'>{val.title}</a>
                  <i class="fas fa-ellipsis-h"></i>
                </div>
                <p class="fs-4">{val.amoumt} <span>{val.title}</span></p>
                <p class="than-lastmo">{val.ratio} <span>{val.msg}</span></p>
              </div>)}
            </div>
            <div className="ad-header my-4">
              <h2 className="display-6">Donation History</h2>
              <div class="ad-searchIcon">
                <a href="#"><i class="fas fa-ellipsis-h"></i></a>
              </div>
            </div>
            {/* </div> */}
            <div className='sliders-items'>
              <table className='donate-table'>
                <thead>
                  <tr>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Email Address</th>
                    <th>Donate Amount</th>
                    <th>Navigation</th>
                  </tr>
                </thead>
                <tbody className="table-rows">
                  {donateApi.map(val => <tr className='item' key={val._id} id="val._id">
                    <td>{val.fname}</td>
                    <td>{val.lname}</td>
                    <td>{val.email}</td>
                    <td className=''>{val.donate}</td>
                    <td className='ps-5'><button id='donate-detail' className='border-0' onClick={() => detailBox(val._id)}><HiOutlineDotsVertical /></button></td>
                    <ul className="droplist donate-list ps-0" id={val._id}>
                      <h4 className='ps-3 fs-5 text-capitalize'>{"user - " + val.fname}</h4>
                      <li onClick={showDetailBox}><a><MdFileOpen /> Detail</a></li>
                      <div className="line"></div>
                      <li><a href="/donate/edit"><MdEdit /> Edit</a></li>
                      <div className="line"></div>
                      <li><a href="/donate/delete"><MdDelete /> Delete</a></li>
                      <div className="line"></div>
                    </ul>
                  </tr>)}
                  {/* <ul className="droplist donate-list">
                      <h4>{"val.fname"}</h4>
                      <li><a href={"/donate/detail/id"}> Detail</a></li>
                      <div className="line"></div>
                      <li><a href="/donate/edit"><MdEdit /> Edit</a></li>
                      <div className="line"></div>
                      <li><a href="/donate/delete"><MdDelete /> Delete</a></li>
                      <div className="line"></div>
                    </ul> */}

                </tbody>
              </table>
              <div className="btn-prev-next">
                <button>Prev</button>
                <button>Next</button>
              </div>
              {/* <p className='not-found' id='not-found'>No Result</p> */}
            </div>
            <section className='detail-dashboard'>
              {/* <div className="layer"></div> */}

              <div className="detail-head">
                <h3>Details Info</h3>
                <div className="icon">
                  <button onClick={() => navigate("/payment/detail")}>Payemt Detail</button>
                  <button><MdOutlinePayment /></button>
                  <button onClick={() => document.querySelector('.detail-dashboard').style.visibility = "hidden"}><RxCross2 /></button>
                </div>
              </div>
              <div className="content-donate">
                <h4 className="">Payement Info</h4>
                <div className='pay-info'>
                  <tr>
                    <td>User Name</td>
                    <td>:</td>
                    <td>Canan Dev</td>
                  </tr>
                  <tr>
                    <td>Email</td>
                    <td>:</td>
                    <td>@canno@gmail.com</td>
                  </tr>
                  <tr>
                    <td>Amount</td>
                    <td>:</td>
                    <td>$3000</td>
                  </tr>
                  <tr>
                    <td>Amount</td>
                    <td>:</td>
                    <td>$3000</td>
                  </tr>
                  <tr>
                    <td>Amount</td>
                    <td>:</td>
                    <td>$3000</td>
                  </tr>
                </div>
                <hr />
                <div className='pay-info'>
                  <tr>
                    <td>User Name</td>
                    <td>:</td>
                    <td>Canan Dev</td>
                  </tr>
                  <tr>
                    <td>Email</td>
                    <td>:</td>
                    <td>@canno@gmail.com</td>
                  </tr>
                  <tr>
                    <td>Amount</td>
                    <td>:</td>
                    <td>$3000</td>
                  </tr>
                  <tr>
                    <td>Amount</td>
                    <td>:</td>
                    <td>$3000</td>
                  </tr>
                  <tr>
                    <td>Amount</td>
                    <td>:</td>
                    <td>$3000</td>
                  </tr>
                </div>
                <hr />
                <div className='pay-info'>
                  <tr>
                    <td>User Name</td>
                    <td>:</td>
                    <td>Canan Dev</td>
                  </tr>
                  <tr>
                    <td>Email</td>
                    <td>:</td>
                    <td>@canno@gmail.com</td>
                  </tr>
                  <tr>
                    <td>Amount</td>
                    <td>:</td>
                    <td>$3000</td>
                  </tr>
                  <tr>
                    <td>Amount</td>
                    <td>:</td>
                    <td>$3000</td>
                  </tr>
                  <tr>
                    <td>Amount</td>
                    <td>:</td>
                    <td>$3000</td>
                  </tr>
                </div>
                <div className='pay-info'>
                  <tr>
                    <td>User Name</td>
                    <td>:</td>
                    <td>Canan Dev</td>
                  </tr>
                  <tr>
                    <td>Email</td>
                    <td>:</td>
                    <td>@canno@gmail.com</td>
                  </tr>
                  <tr>
                    <td>Amount</td>
                    <td>:</td>
                    <td>$3000</td>
                  </tr>
                  <tr>
                    <td>Amount</td>
                    <td>:</td>
                    <td>$3000</td>
                  </tr>
                  <tr>
                    <td>Amount</td>
                    <td>:</td>
                    <td>$3000</td>
                  </tr>
                </div>
                <div className='pay-info'>
                  <tr>
                    <td>User Name</td>
                    <td>:</td>
                    <td>Canan Dev</td>
                  </tr>
                  <tr>
                    <td>Email</td>
                    <td>:</td>
                    <td>@canno@gmail.com</td>
                  </tr>
                  <tr>
                    <td>Amount</td>
                    <td>:</td>
                    <td>$3000</td>
                  </tr>
                  <tr>
                    <td>Amount</td>
                    <td>:</td>
                    <td>$3000</td>
                  </tr>
                  <tr>
                    <td>Amount</td>
                    <td>:</td>
                    <td>$3000</td>
                  </tr>
                </div>
                <div className='pay-info'>
                  <tr>
                    <td>User Name</td>
                    <td>:</td>
                    <td>Canan Dev</td>
                  </tr>
                  <tr>
                    <td>Email</td>
                    <td>:</td>
                    <td>@canno@gmail.com</td>
                  </tr>
                  <tr>
                    <td>Amount</td>
                    <td>:</td>
                    <td>$3000</td>
                  </tr>
                  <tr>
                    <td>Amount</td>
                    <td>:</td>
                    <td>$3000</td>
                  </tr>
                  <tr>
                    <td>Amount</td>
                    <td>:</td>
                    <td>$3000</td>
                  </tr>
                </div>
                <hr />
                <div className='pay-info'>
                  <tr>
                    <td>User Name</td>
                    <td>:</td>
                    <td>Canan Dev</td>
                  </tr>
                  <tr>
                    <td>Email</td>
                    <td>:</td>
                    <td>@canno@gmail.com</td>
                  </tr>
                  <tr>
                    <td>Amount</td>
                    <td>:</td>
                    <td>$3000</td>
                  </tr>
                  <tr>
                    <td>Amount</td>
                    <td>:</td>
                    <td>$3000</td>
                  </tr>
                  <tr>
                    <td>Amount</td>
                    <td>:</td>
                    <td>$3000</td>
                  </tr>
                </div>
                <hr />
              </div>
            </section>
          </section>

        </div>
      </div>
    </section>
  )
}
