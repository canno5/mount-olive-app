import React from 'react'

export const Genral_Form = () => {
    return (
        <>
            {/* <section className="container my-5"> */}
            <section className="discover-section my-5">
                <div className="main-forumbox">
                    <div className="genralbox">
                        <div className="home-staff-link">
                            <ul>
                                <li><a href="#">Home</a></li>
                                <i className="fa-sharp fa-solid fa-chevron-right"></i>
                                <li><a href="#">Forums</a></li>
                                <i className="fa-sharp fa-solid fa-chevron-right"></i>
                                <li><a href="#">General Forums</a></li>

                            </ul>
                            <h3 style={{ whiteSpace: "nowrap" }}>General Forums</h3>
                        </div>
                        <h6 className="form-heading">This forum has 4 topics, 3 replies, and was last updated 8 years, 4 months ago
                            by <a href="#" className="text-decoration-none text-secondary">Mount Olive.</a></h6>
                        <p style={{ fontSize: "13px;" }}>Viewing 4 topics - 1 through 4 (of 4 total)</p>
                        <table className="table">
                            <thead>
                                <tr>
                                    <th scope="col">Topic</th>
                                    <th scope="col">Voices</th>
                                    <th scope="col">Posts</th>
                                    <th scope="col">Last Post</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Super Sticky Topic</td>
                                    <td>Sticky Topic</td>
                                    <td>Normal Topic</td>
                                    <td>Closed Topic</td>
                                </tr>
                                <tr>

                                    <td>Sticky Topic</td>
                                    <td>Jacob</td>
                                    <td>Thornton</td>
                                    <td>@fat</td>
                                </tr>
                                <tr>
                                    <td>Normal Topic</td>
                                    <td colspan="2">Larry the Bird</td>
                                    <td>@twitter</td>
                                </tr>
                                <tr>
                                    <td className="border-0">Closed Topic</td>
                                    <td className="border-0" colspan="2">Larry the Bird</td>
                                    <td className="border-0">@twitter</td>
                                </tr>
                            </tbody>
                        </table>
                        <hr className="border-view" />
                        <div className="view-topic">
                            <p className="mb-0">Viewing 4 topics - 1 through 4 (of 4 total)</p>
                            <h6>You must be logged in to create new topics.</h6>
                        </div>
                        <div className="login-container bg-light border-0 w-100">
                            <form action="" method="post">
                                <h2 className="text-center text-uppercase">Log In</h2>
                                <div className="mb-3">
                                    <label for="" className="pb-3">Username</label>
                                    <input type="text" name="" id="" />
                                </div>
                                <div className="mb-3">
                                    <label for="" className="pb-3">Passwrod</label>
                                    <input type="password" name="" id="" />
                                </div>
                                <div className="checkBoxBtn margbotm">
                                    <div className="d-flex align-items-center">
                                        <input type="checkbox" />
                                        <label for="" style={{ fontSize: "11px;" }}>Keep me signed in</label>
                                    </div>

                                </div>
                                <button className="btn btn-dark w-100">Log in</button>
                            </form>

                        </div>
                    </div>
                    <div>
                        <div className='formbox'>
                            <div className="userdash bg-light">
                                <div className="user d-flex">
                                    <figure className="img-box mb-0">
                                        <img src="images/defauktplaceholder.jpg" alt="" />
                                    </figure>
                                    <div className="ps-3">
                                        <p className="mb-0">Welcome</p>
                                        <h3 className="mb-0">Guest</h3>
                                    </div>
                                </div>
                                <div className="btnuser my-3">
                                    <a href="#">Login</a>
                                    <span className="left-line"></span>
                                    <a href="#">Register</a>
                                </div>
                                <hr />
                                <p className="log-para">You are logged out.</p>
                            </div>
                            <div className="guest-forms">
                                <h3 className="fs-4 py-2 my-4">Forum Status</h3>
                                <div className="d-flex justify-content-between">
                                    <p className="mb-0 fw-bold">4</p>
                                    <p className="mb-0">Registered Users</p>
                                </div>
                                <hr />

                                <div className="d-flex justify-content-between">
                                    <p className="mb-0 fw-bold">4</p>
                                    <p className="mb-0">Forums</p>
                                </div>
                                <hr />
                                <div className="d-flex justify-content-between">
                                    <p className="mb-0 fw-bold">13</p>
                                    <p className="mb-0">Topics</p>
                                </div>
                                <hr />

                                <div className="d-flex justify-content-between">
                                    <p className="mb-0 fw-bold">9</p>
                                    <p className="mb-0">Registered Users</p>
                                </div>
                                <hr />
                                <div className="d-flex justify-content-between">
                                    <p className="mb-0 fw-bold">9</p>
                                    <p className="mb-0">Registered Users</p>
                                </div>
                                <hr />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
