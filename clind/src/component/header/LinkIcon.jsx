import React from 'react'
import { FaFacebookF, FaLinkedin } from "react-icons/fa";
import { FaTwitter } from 'react-icons/fa';
import { FaInstagram } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaPinterest } from "react-icons/fa";


export const LinkIcon = () => {
    return (<div class="link-icon">
        <a href="https://www.facebook.com/mtolivepk" target="_blank"><FaFacebookF/></a>
        <a href="#"><FaTwitter/></a>
        <a href="#"><FaInstagram/></a>
        <a href="#"><FaYoutube/></a>
        <a href="#"><FaLinkedin/></a>
        <a href="#"><FaPinterest/></a>
    </div>
    )
}
