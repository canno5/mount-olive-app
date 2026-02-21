import { useEffect } from 'react';
import Home from '../Home';
import { NavLink } from 'react-router-dom';
export const Navbar = () => {
    // const searchFilerShow = () => {
    // }
    const searchFilter = () => {
        <Home onClick={searchFilerShow} />
        // document.body.style.backgroundColor = 'red'
        // document.querySelector('.home-page').style.backgroundColor = 'red';
        // document.querySelector('.searc-layer').style.display = 'flex'
        // document.getElementById('searchbox').focus();

        // document.querySelector('.searc-layer').style.visibility = 'visible';


    };
    const navbar = document.querySelector(".navbar");
    const logo = document.getElementsByClassName("logo")
    const socLinks = document.querySelector(".link-icon");
    const searchBox = document.querySelector('.searchbox');
    const followerLink = document.querySelector(".follower-link");
    // document.querySelector('.btn-cross').addEventListener('click', ()=>{
    //     document.querySelector('.searc-layer').style.display = 'none';
    // });
    useEffect(() => {
        if (navbar != null) {
            window.addEventListener("scroll", () => {
                // console.log(navbar);
                if (document.documentElement.scrollTop > 10) {
                    // alert("Scrolling... Top")
                    document.querySelector(".topBtn").style.display = "block";
                    // document.querySelector(".topBtn").style.opacity = 1;

                    // document.getElementById().style.opacity = "1"
                    navbar.style.height = "68px";
                    // logo[0].children[0].style.width = "15%";
                    logo[0].children[0].children[0].style.width = '20%';
                    socLinks.style.display = "none";
                    searchBox.children[0].style.backgroundColor = '#202022'
                    searchBox.children[0].style.color = '#fff'
                    // console.log(logo);

                    document.querySelector(".follower-link").style.display = "inline";
                    // socLinks.classList.add("soc-link");


                } else if (document.documentElement.scrollTop == 0) {
                    document.querySelector(".topBtn").style.display = "none";
                    navbar.style.height = null;
                    // logo[0].children[0].style.width = null;
                    logo[0].children[0].children[0].style.width = null;
                    socLinks.style.display = null;
                    document.querySelector(".follower-link").style.display = "none";
                    socLinks.classList.remove("soc-link");
                    searchBox.children[0].style.backgroundColor = null;
                    searchBox.children[0].style.color = null;
                }
            });
        }
        if (followerLink != null) {

            followerLink.addEventListener("click", function () {
                // socLinks.style.display = "block";
                // socLinks.style.display = null;

                // socLinks.classList.replace("link-icon", "soc-link-hide");

                // socLinks.classList.remove("link-icon");
                if (socLinks.style.display == "none") {
                    // socLinks.classList.replace("link-icon", "soc-link");
                    socLinks.classList.add("soc-link");
                    socLinks.style.display = "block";
                    // socLinks.style.opacity = 1;
                }
                else {
                    socLinks.classList.remove("soc-link")
                    socLinks.style.display = "none";

                }
                // socLinks.classList.replace("link-icon", "soc-link-hide");



                // alert("Hello")

            });
        }
    },[])

    return (
        <>
            <section className='topfooter-section bg-light'>
                <div className="top_footer container">
                    <p className="mb-0"><a href="tel:+923452783434" target="_blank">+92-3452783434</a></p>
                    <ul className='me-auto'>
                        <li><NavLink to='/'>Home</NavLink> </li>
                        <li><a href="#">About<i className="fa-sharp fa-solid fa-chevron-down"></i></a>
                            <ul className="droplist about-lists">
                                <li><NavLink to="/people">Staff & Leader</NavLink></li>
                                <div className="line"></div>
                                <li><NavLink to="/history">Statment of Faith</NavLink></li>
                                <div className="line"></div>
                                <li><NavLink to="/statment-of-faith">Church History</NavLink></li>
                                <div className="line"></div>
                            </ul>
                        </li>
                        <li><a href="#"> Location<i className="fa-sharp fa-solid fa-chevron-down"></i></a>
                            <ul className="droplist">
                                <li><NavLink to="/main_location" className="">Main Location</NavLink></li>
                                <div className="line"></div>
                                <li><NavLink to="south_location">South Mission</NavLink></li>
                                <div className="line"></div>

                                <li><NavLink to="north_mission">North Mission</NavLink></li>
                                <div className="line"></div>

                                <li><NavLink to="vithnam_mission">Vietnam Mission</NavLink></li>
                                <div className="line"></div>
                            </ul>
                        </li>
                        <li><a href="#">Formus<i className="fa-sharp fa-solid fa-chevron-down"></i></a>
                            <ul className="droplist formlists">
                                <li><NavLink to="genral_form" className="">General Form</NavLink></li>
                                <div className="line"></div>
                                {/* <li><NavLink to="#">Pre-Sale Inquire</NavLink></li>
                                <div className="line"></div> */}
                                <li><NavLink to="#">Mount Olive Form</NavLink></li>
                                <div className="line"></div>
                                <li><NavLink to="#">Frenquently ask Question</NavLink></li>
                                <div className="line"></div>
                            </ul>
                        </li>
                        <li><NavLink to="contact">Contact Us</NavLink></li>
                    </ul>
                    <div className='donate-btn'>
                        <NavLink to="login" className="user-aunticate"><i className="fa-solid fa-right-to-bracket"></i>LOGIN</NavLink>
                        {/* <NavLink to="login" className="user-aunticate"><i className="fa-solid fa-right-to-bracket"></i>LOGIN</NavLink> */}
                        {/* <NavLink to="login" className="user-aunticate"><i className="fa-solid fa-right-to-bracket"></i>REGISTER</NavLink> */}
                        <NavLink to="cart" className="user-aunticate"><i class="fa-solid fa-cart-shopping"></i>$0.00</NavLink>
                        <button className="btn-donate"><NavLink to="donate">Donate</NavLink></button>
                    </div>
                </div>
            </section>
            <nav className="navbar navbar-expand-lg navbar-light bg-light">
                <div className="container container-fluid">
                    <div className="logo">
                        <NavLink to="/"><img src="images/mountolive.webp" alt="" /></NavLink>
                    </div>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse"
                        data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false"
                        aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <NavLink className="nav-link active" aria-current="page" to="/">Home</NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink className="nav-link" to="#">Media <i className="fa-sharp fa-solid fa-chevron-down"></i></NavLink>
                                <ul className="formlist">
                                    <li className="" ><NavLink className="" to="sermon">Sermons</NavLink>
                                    </li>
                                    <div className="line"></div>
                                    <li><NavLink to="watch">Watch Live</NavLink></li>
                                </ul>
                            </li>
                            <li className="nav-item">
                                <NavLink className="nav-link" href="#">Connect<i className="fa-sharp fa-solid fa-chevron-down"></i></NavLink>
                                <ul className="formlist">
                                    <li><NavLink to="/category/news/" className="">Latest News</NavLink></li>
                                    <div className="line"></div>
                                    <li><NavLink to="events">Up coming Event</NavLink></li>
                                    <div className="line"></div>
                                    <li><NavLink to="minitries" className="">Minitries</NavLink></li>
                                    <div className="line"></div>
                                    <li><NavLink to="gallery">Galleries</NavLink></li>
                                </ul>
                            </li>
                            <li className="nav-item">
                                <NavLink className="nav-link" to="/category/blog/">Blog</NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink className="nav-link" to="shop">Store</NavLink>
                            </li>

                        </ul>
                        <div className="link-icon">
                            <a href="https://www.facebook.com/mtolivepk" target="_blank"><i
                                className="fa-brands fa-facebook-f"></i></a>
                            <a href="#"><i className="fa-brands fa-twitter"></i></a>
                            <a href="#"><i className="fa-brands fa-instagram"></i></a>
                            <a href="#"><i className="fa-brands fa-youtube"></i></a>
                            <a href="#"><i className="fa-brands fa-linkedin-in"></i></a>
                            <a href="#"><i className="fa-brands fa-pinterest"></i></a>
                        </div>
                        <div className="searchbox">
                            <a href="#" onClick={searchFilter}><i className="fa-solid fa-magnifying-glass"></i></a>
                            <button type="button" className="follower-link">Follow</button>
                        </div>
                    </div>
                </div>
            </nav>
            <a href="#" className="topBtn"><i className="fas fa-angle-up"></i></a>
        </>
    )
}
