import React from 'react'
import { useState } from 'react';
import { DonateInputBox } from '../component/DonateInputBox';
import { NavLink } from "react-router-dom"
import { donate } from '../api/serverapi';

const defDonate = { fname: '', lname: '', email: '', donate: '' }
export const Donate = () => {
    let [val, setVal] = useState();
    let [obj, setObj] = useState(defDonate);
    const donaeArr = [
        { id: 1, title: 'First Name is used to personalize your donation record.', placeholder: 'First Name ', type: 'text', name: "fname", value: obj.fname },
        { id: 2, title: 'Last Name is used to personalize your donation record.', placeholder: 'Last Name ', type: 'text', cls: 'text-lastname', name: "lname", value: obj.lname },
        { id: 3, title: 'Email Address is used to personalize your donation record.', placeholder: 'Email Address ', type: 'email', cls: 'text-email', clstwo: 'emal-one-line', name: "email", value: obj.email },
        // { id: 4, title: 'Email Address is used to personalize your donation record.', placeholder: 'Email Address ', type: 'email', cls: 'text-email', clstwo: 'emal-one-line', name: "donate" }
    ]

    const InputEvent = (event) => {
        let { value, name } = event.target;

        // let value = event.target.value;
        // let name = event.target.name;
        if (name === "fname" || name === "lname" || name === "email") {
            setObj({ ...obj, [name]: value });
        }
        else if (name === 'donate') {
            setObj({ ...obj, donate: value });
        }
        // if (name === "donate") {
        // document.getElementById('donate-value').value = value;
        // document.getElementById('totl-value').value = `$${value}`;
        // setObj({ ...obj, donate: value });
        // }
        if (name == "amount") {
            document.getElementById('donate-value').value = value;
            document.getElementById('totl-value').value = `$${value}`;
            setObj({ ...obj, donate: value });

        }
        if (name === 'cusamount') {
            document.getElementById('donate-value').value = null;
            document.getElementById('donate-value').focus();
            let totalVal = document.getElementById('donate-value');
            totalVal.addEventListener("change", function () {
                let newVal = document.getElementById('donate-value').value;
                document.getElementById('totl-value').value = `$${newVal}`;
            })
            // console.log(newVal);
            // document.getElementById('totl-value').value = 2000;
            // document.getElementById('totl-value').value = newVal;
            // document.getElementById('totl-value').value = newVal;
            // document.getElementById('totl-value').value = 2300;
            // document.getElementById('donate-value').addEventListener("focusout", function () {
            // document.getElementById('totl-value').value = newVal;
            //     // alert('canno');
            //     // console.log('focus in');
            //     setVal(value);
            //     console.log(value);
            // })
            // let value = document.getElementById('donate-value').value;
            // setVal(value)

            // document.getElementById('totl-value').focus();
        }
        // else {
        //     document.getElementById('donate-value').value = value;
        //     document.getElementById('totl-value').value = `$${value}`;
        // }
        // setVal('');
    }
    const donateBox = async (e) => {
        e.preventDefault();
        // alert(obj.fname + obj.lname + obj.email + obj.donate);
        // console.log(obj);
        // setObj(defDonate)
        // console.log(val);
        if (!obj.fname || !obj.lname || !obj.email || !obj.donate) {
            alert("Please fill this input fields");
            // return;
        }
        const res = await donate(obj);
        if (res.status === 201) {
            setObj(defDonate);
            setVal("");
            document.getElementById('donate-value').value = null;

        }
        // console.log(res);
    }

    return (
        <>
            <section className="container watch-livestreaming donate-content my-5">
                <div className="home-staff-link py-4 me-0">
                    <ul className="pb-0">
                        {/* <li><a href="/">Home</a></li> */}
                        <li><NavLink to='/' title='Home'>Home</NavLink></li>
                        <i className="fa-sharp fa-solid fa-chevron-right"></i>
                        {/* <li><a href="/donate">Donate</a></li> */}
                        <li><NavLink to='/donate' title='Home'>Donate</NavLink></li>

                    </ul>
                    <h2 className='text-center mb-0 py-4'>Donate</h2>
                    <p className="notice-msg mb-0 py-3"><span className="fw-bolder ps-3">Notice: </span><i
                        className="fa-solid fa-triangle-exclamation"></i> Test mode is enabled. While
                        in test mode no live donations are processed.
                    </p>
                </div>
                <div className="donate-form">
                    <div className="donate-box d-flex">
                        <button className="btn-dolr"><i className="fa-sharp fa-solid fa-dollar-sign"></i></button>
                        <input type="text" id="donate-value" name='donate' onChange={InputEvent} />
                        {/* onChange={(e) => setVal(`$${e.target.value}`)} */}
                    </div>
                    <div className="donate-btns my-3">
                        <button id="twenty-dolr" onClick={InputEvent} value='20' name='amount'><i
                            className="fa-sharp fa-solid fa-dollar-sign"></i>20</button>
                        <button id="fifty-dolr" onClick={InputEvent} value='50' name='amount' ><i className="fa-sharp fa-solid fa-dollar-sign"></i>50</button>
                        <button id="hund-dolr" onClick={InputEvent} value='100' name='amount' ><i className="fa-sharp fa-solid fa-dollar-sign"></i>100</button>
                        <button id="fifhund-dolr" onClick={InputEvent} value='500' name='amount' ><i
                            className="fa-sharp fa-solid fa-dollar-sign"></i>500</button>
                        <button className="text-uppercase" id="custm-amt" onClick={InputEvent} name='cusamount'>Custome Amount</button>
                    </div>
                    <div className="person-form">
                        <h2 className="my-4">Personal Info</h2>
                        <form action="" method="post" onSubmit={donateBox}>
                            <div className="input-box">
                                {donaeArr.map(val => <DonateInputBox key={val.id} title={val.title} placeholder={val.placeholder} type={val.type} cls={val.cls} clstwo={val.clstwo} name={val.name} onEvent={InputEvent} value={val.value} />)}
                                {/* <div className="mb-3 w-100 me-3 inputField">
                                    <div className="d-flex">
                                        <label htmlFor="exampleFormControlInput1" className="form-label">First Name <i
                                            className="fa-solid fa-asterisk"></i></label>
                                        <div className="iconBox">
                                            <i className="fa-solid fa-circle-question fw-light"></i>
                                            <p className="text">First Name is used to personalize your donation record.</p>
                                        </div>
                                    </div>
                                    <input type="email" className="form-control" id="exampleFormControlInput1"
                                        placeholder="First Name" />
                                </div>
                                <div className="mb-3 w-100 ms-3 inputField">
                                    <div className="d-flex">
                                        <label for="exampleFormControlInput1" className="form-label">Last Name <i
                                            className="fa-solid fa-asterisk"></i></label>
                                        <div className="iconBox">
                                            <i className="fa-solid fa-circle-question fw-light"></i>
                                            <p className="text text-lastname">Last Name is used to personalize your donation record.</p>
                                        </div>
                                    </div>
                                    <input type="text" className="form-control" id="exampleFormControlInput1"
                                        placeholder="Last Name" />
                                </div> */}
                            </div>

                            {/* <div className="mb-3 input-box inputField">
                                <div className="d-flex">
                                    <label for="exampleFormControlInput1" className="form-label">Email Address  <i
                                        className="fa-solid fa-asterisk"></i></label>
                                    <div className="iconBox">
                                        <i className="fa-solid fa-circle-question fw-light"></i>
                                        <p className="text">Email Address is used to personalize your donation record.</p>
                                    </div>
                                </div>

                                <input type="email" className="form-control" id="exampleFormControlInput1"
                                    placeholder="name@example.com" />
                            </div> */}
                            <div className="d-flex total-box">
                                <button className="btn-dolr">Donation Total</button>
                                <input type="text" readOnly className="px-0 text-center" id="totl-value" value={val} onChange={InputEvent} />
                            </div>
                            <button className="btn-donat mt-3" type="submit">Donate Now</button>
                            {/* <button onClick={donateBox} className="btn-donat mt-3" type="submit">Donate Now</button> */}

                        </form>


                    </div>

                </div>
            </section>
        </>
    )
}
