import { useState } from "react";
import {FiAlignRight, FiXCircle} from "react-icons/fi";
import { FaPhoneVolume } from "react-icons/fa6";

const Navbar = () => {
    const [nav, setNav] = useState({isOpen: false, iconColor: "black" });
    const changeNav = () => {
        setNav({
            isOpen: !nav.isOpen,
            iconColor: nav.iconColor === "black" ? "white" : "black"
        });
    };

    const [navColor, setNavColor] = useState(false);
    const changeNavBarColor = () => {
        if(window.scrollY >= 10) {
            setNavColor(true);
        } else {
            setNavColor(false);
        }
    };

    window.addEventListener("scroll", changeNavBarColor);

  return (
    <nav className={"fixed w-full flex justify-between items-center px-5 z-50 py-3 " + 
                    "transition-colors duration-500 " + 
            (navColor && "bg-gray-900/30 shadow-md")
        }
    >
        {/* Logo */}
        <a href="#home" className="font-bold text-black-600 text-3xl z-20" onClick={changeNav}>
            BOS LLC
        </a>
        {/* Navigation */}
        <div 
            className={
                "cursor-pointer flex gap-x-7 text-lg font-medium text-black-600 sm:top-0 sm:left-0 " +
                // "sm:h-screen sm:w-full sm:bg-black/70 sm:flex-col sm:items-center sm:justify-center " +
                "sm:h-screen sm:w-full sm:bg-black/70 sm:flex-col sm:items-center " +
                "sm:gap-y-4 sm:text-white sm:text-3xl z-10 " +
                (nav.isOpen ? "sm:fixed" : "sm:hidden")
            }
        >
            <a href="#home" className="hover:underline sm:mt-10" onClick={changeNav}>Home</a>
            <a href="#about" className="hover:underline" onClick={changeNav}>About Us</a>
            <a href="#portfolio" className="hover:underline" onClick={changeNav}>Portfolio</a>
            <a href="#projects" className="hover:underline" onClick={changeNav}>Projects</a>
            <a href="#contact" className="hover:underline" onClick={changeNav}>Contact</a>
            <a href="#" className="hover:underline items-center">Call Us</a>
        </div>
        {/* Hamburger */}
        <div className="hidden sm:block sm:text-white cursor-pointer text-gray-600 text-2xl z-20"
            onClick={changeNav}
            style={{ color: nav.iconColor }}>
            {nav.isOpen ? <FiXCircle /> : <FiAlignRight />}
        </div>
    </nav>
  )
}

export default Navbar