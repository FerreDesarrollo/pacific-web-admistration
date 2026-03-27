import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { IoSettingsOutline } from "react-icons/io5";
import { FaUserCircle } from "react-icons/fa";
import { BiLogOut } from "react-icons/bi";
import { LuHandHelping } from "react-icons/lu";
import { IoMdMenu } from "react-icons/io";
import { MdMenuOpen } from "react-icons/md";
import {jwtDecode} from 'jwt-decode';

interface HeaderProps{
  toggleNav ?: () => void; 
  toggleCollapse ?: () => void;
  isCollapsed ?: boolean;
}

const Header = ({toggleNav, toggleCollapse, isCollapsed}:HeaderProps) => {
  const navigate = useNavigate();
  const [isUserOptions, setIsUserOptions] = useState<boolean>(false);
  const userOptionsRef = useRef<HTMLDivElement>(null);
  const userIconRef = useRef<HTMLDivElement>(null);
  const [username, setUsername] = useState<string | null>(null);


  const handleCerrarSesion = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (
      userOptionsRef.current &&
      !userOptionsRef.current.contains(event.target as Node) &&
      userIconRef.current &&
      !userIconRef.current.contains(event.target as Node)
    ) {
      setIsUserOptions(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    const token = localStorage.getItem('token');
    if (token) {
      const decodedToken: { username: string } = jwtDecode(token);
      setUsername(decodedToken.username);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="bg-white text-appBase-950 shadow-md p-3 font-poppins fixed top-0 left-0 w-full z-20">
      <div className="flex px-4 items-center">
      
        <div className={`text-3xl flex-1 hidden md:flex  items-center ${isCollapsed ? 'md:ml-[85px]' : 'md:ml-[270px]'} space-x-3`}>
          {/* 
          <div className={"w-[220px] "+ (isCollapsed ? 'flex' : 'hidden')}>
                <img src={logo} alt="logo" className='w-full object-contain'/>
          </div>*/}
          <MdMenuOpen 
            className={`text-4xl cursor-pointer hover:text-appBase-800 transition-all duration-300 ease-in-out ${isCollapsed ? 'rotate-180' : ''}`}
            onClick={toggleCollapse}
          />
        </div>
        {/*Menu movil*/}
        <div className='md:hidden text-4xl flex-1'>
          <IoMdMenu className='hover:text-appBase-800 hover:text-5xl transition-all duration-300 ease-in-out cursor-pointer' onClick={toggleNav}/>
        </div>

        {/* Navigation Links (Desktop version) */}
        <nav className="flex space-x-10 items-center text-xl">
          <IoSettingsOutline className='text-3xl cursor-pointer hover:text-appBase-800 transition-all duration-300 ease-in-out' onClick={() => navigate("/configuraciones")}/>
          <div
        ref={userIconRef}
        className='flex items-center space-x-3 hover:text-appBase-800 cursor-pointer transition-all duration-300 ease-in-out relative select-none'
        onClick={() => setIsUserOptions((prev) => !prev)}
      >
        <FaUserCircle className='text-6xl' />
        <h1 className='hidden md:flex'>¡Hola, {username ? username : 'Usuario'}!</h1>

            <AnimatePresence>
              {isUserOptions && (
                <motion.div
                  ref={userOptionsRef}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.2 }}
                  className='absolute right-0 top-14 bg-white  text-black shadow-lg rounded-lg text-base p-2'
                >
                  <div className='flex items-center hover:bg-appBase-50 w-full hover:text-appBase-800 rounded-t-lg'>
                    <button
                      onClick={handleCerrarSesion}
                      className="block px-4 py-4 text-left w-full">
                      Cerrar Sesión
                    </button>
                    <BiLogOut className='text-base'/>
                  </div>
                  <div className='flex items-center hover:bg-appBase-50 w-full hover:text-appBase-800 rounded-b-lg'>
                    <button
                      onClick={() => navigate("/mesa_ayuda")}
                      className="block px-4 py-4 text-left w-full">
                      Ayuda
                    </button>
                    <LuHandHelping className='text-base' />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;