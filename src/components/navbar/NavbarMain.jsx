import NavbarLogo from './NavbarLogo'
import NavbarLinks from './NavbarLinks'
import NavbarBtn from './NavbarBtn'
import { GiHamburgerMenu } from "react-icons/gi";
import { useState } from 'react';

const NavbarMain = () => {
    const [menuOpen, setMenuOpen]=useState(false);
    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
    }

  return (
    <nav className='max-w-[1300px] mx-auto w-full  px-4 fixed left-[50%] -translate-x-[50%] z-20 flex gap-4 mt-2'>
        <div className="flex justify-between w-full max-w-[1200px] mx-auto  bg-morepurple items-center p-6 rounded-r-full rounded-l-full border-pink border-[0.5px] min-w-[300px]">
            <NavbarLogo/>
            <div className={`${menuOpen ? "sm:block" : "sm:hidden"} lg:block`}>
                <NavbarLinks/>
            </div>
            <div className=' flex flex-row gap-4 items-center'>
                <NavbarBtn/>
            </div>

        </div>
        <div className="flex lg:hidden sm:block p-6 bg-morepurple items-center justify-center rounded-full  border-pink border-[0.5px] ">
            <button className='text-2xl p-3 border border-pink rounded-full text-white ' onClick={toggleMenu}>
                <GiHamburgerMenu />
            </button>
        </div>
    </nav>
  )
}

export default NavbarMain
