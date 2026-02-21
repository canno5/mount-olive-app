import React, { useRef, useState } from 'react'
import { useLoading } from '../hook/useLoading';
import { LoadingBox } from '../component/LoadingBox';
const Contact = () => {
    const loading = useLoading();
    // const input = useRef()
    // console.log(input);
    let defContact = {
        name: "",
        email: "",
        subject: "",
        message: ""
    }
    const [inputData, setInputData] = useState(defContact);
    const InputEvent = (e)=>{
        const {value, name} = e.target;
        setInputData({...inputData, [name]:value})
    }



    // console.log(inputData);

    const contactArr = [
        { id: 1, type: "text", label: "Your Name (required)", name:'name' },
        { id: 2, type: "email", label: "Your Email (required)", name:"email" },
        { id: 3, type: "text", label: "Subject", name:"subject" },
    ]
    const subContact = (e)=>{
        e.preventDefault()
        

        // alert(inputData.name + inputData.email + ' '+  inputData.subject + inputData.message )
    }

    return (
        loading.loading ?
            <section class="discover-section locations-header mb-5">
                <div class="content-wrapper-outer">
                    <div class="content-wrapper w-100">
                        <div class="home-staff-link mt-5">
                            <ul>
                                <li><a href="#" class="active">Home</a></li>
                                <i class="fa-sharp fa-solid fa-chevron-right"></i>
                                <li><a href="#">Contact us</a></li>
                            </ul>
                            <div class="pb-4">
                                <h2 class="text-center mb-0 display-3">Contac Us</h2>
                                <p class="text-center border-0">We will always for you</p>
                            </div>
                        </div>
                        <div class="con-form bg-light">
                            <form action="post" onSubmit={subContact}>
                                {contactArr.map(val =>
                                    <div key={val.id} className="mb-3">
                                        <label htmlFor="" className="form-label">{val.label}</label>
                                        <input type={val.type} className="form-control" id="" name={val.name} onChange={InputEvent}  />
                                    </div>)}
                                <div className="mb-3">
                                    <label for="exampleFormControlTextarea1" className="form-label">Your Message</label>
                                    <textarea className="form-control" id="exampleFormControlTextarea1" rows="3" name='message' onChange={InputEvent}></textarea>
                                </div>
                                <button class="btn-sub" type="submit">Send</button>
                            </form>
                        </div>
                    </div>
                </div>
            </section> : <LoadingBox />
    )
}
export default Contact