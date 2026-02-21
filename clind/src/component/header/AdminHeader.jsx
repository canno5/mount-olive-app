import React from 'react'
import { NavLink } from 'react-router-dom'
import { BsThreeDotsVertical } from "react-icons/bs";
export const AdminHeader = () => {
    // <i class="fa-solid fa-sliders"></i>
    // <i class="fa-solid fa-message-middle-top"></i>
    // <i class="fa-solid fa-users-line"></i>
    // <i class="fa-solid fa-user-tie"></i>
    // <i class="fa-solid fa-bag-shopping"></i>
    // <i class="fa-solid fa-address-book"></i>
    const adminLinkArr = [
        { id: 1, title: "Dashboard", link: "/admin/dashboard", icon: "fa-house" },
        // { id: 1, title: "Logo", link: "/admin/dashboard", icon: "fa-house" },
        // { id: 2, title: "Header", link: "/admin/dashboard", icon: "fa-house" },
        { id: 3, title: "Sliders", link: "/admin/sliders", icon: "fa-sliders" },
        { id: 3, title: "Carasouel", link: "/admin/carasouel", icon: "fa-sliders" },
        // { id: 3, title: "Prayer Section", link: "/admin/carasouel", icon: "fa-sliders" },
        { id: 4, title: "Profile", link: "/admin/profile", icon: "fa-user" },
        { id: 5, title: "Sermons", link: "/admin/sermon", icon: "fa-address-book" },
        { id: 6, title: "Live", link: "/admin/live-session", icon: "fa-address-book" },
        { id: 7, title: "Contact", link: "/admin/contact", icon: "fa-address-book" },
        { id: 8, title: "User", link: "/admin/user", icon: "fa-users-line" },
        { id: 8, title: "Blogs Us", link: "/admin/blogs", icon: "fa-users-line" },
        { id: 9, title: "Form", link: "/admin/form", icon: "fa-user-tie" },
        { id: 10, title: "Product", link: "/admin/product", icon: "fa-bag-shopping" },
        { id: 11, title: "Donate", link: "/admin/donate", icon: "fa-bag-shopping" },
        { id: 12, title: "Latest News", link: "/admin/latest-news", icon: "fa-bag-shopping" },
        { id: 13, title: "Event", link: "/admin/event", icon: "fa-address-book" },
        { id: 14, title: "Ministries", link: "/admin/ministries", icon: "fa-address-book" },
        { id: 15, title: "Gallries", link: "/admin/gallries", icon: "fa-address-book" },
        { id: 16, title: "Logout", link: "/admin/logout", icon: "fa-bag-shopping" }
    ]
    return (
        <div className="admin_header w-25" >
            <div className="profile">
                <div className='prof d-flex align-items-center justify-content-center'>
                    <button>
                        <i class="fa-solid fa-user"></i>
                    </button>
                    {/* <img src="/images/defauktplaceholder.jpg" alt="" /> */}
                    <div className='prof-msg'>
                        <h3>Dr.Muneer Store</h3>
                        <p>Admin Welcome</p>
                    </div>
                    <button className="adminbtn bg-transparent"><BsThreeDotsVertical size='1.4rem' />
                    </button>
                </div>
            </div>
            {/* <header> */}
            <ul className="mb-0">
                {adminLinkArr.map(val =>
                    <li className='d-flex align-items-center nav-item'>
                        <i className={"fa-solid " + val.icon}></i>
                        <NavLink key={val.id} className="nav-link active" aria-current="page" to={val.link}>{val.title} </NavLink>
                        
                    </li>
                )}
                        {/* <NavLink key={1} className="nav-link active" aria-current="page" to={''}>{'canno'} </NavLink> */}

            </ul>

            {/* </header> */}
        </div>
    )
}
