import { AiOutlineWhatsApp } from "react-icons/ai"; 
import { AiFillFacebook } from "react-icons/ai"; 
import { AiFillGithub } from "react-icons/ai"; 
import { BsLinkedin } from "react-icons/bs";

const phoneNumber = "201010950727";

export const footerLinks = [
    {title: "LinkedIn", icon: BsLinkedin, href: "https://www.linkedin.com/in/moaaz-tarek-dev/"},
    {title: "Github", icon: AiFillGithub, href: "#"},
    {title: "Facebook", icon: AiFillFacebook, href: "https://www.facebook.com/moaaz.tsh/"},
    {title: "WhatsApp", icon: AiOutlineWhatsApp, href: `https://api.whatsapp.com/send?phone=${phoneNumber}`}
]