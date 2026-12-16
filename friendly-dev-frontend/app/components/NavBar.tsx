
import {useState} from 'react';
import {NavLink} from 'react-router';
import { FaTimes, FaBars } from 'react-icons/fa';

const NavBar = () => {
    const [menuOpen, setMenuOpen]= useState(false);

    const base = 'transition hover:text-blue-400';
    const active = 'text-blue-400 font-semibold';


  return (
    <nav className='bg-gray-800 border-b border-gray-700 shadow-md sticky top-0 z-50'>
        <div className='max-w-6xl max-auto px-6 py-4 flex justify-between items-center'>
            <NavLink 
                to='/' 
                className='flex items-center gap-2 text-lg font-bold text-blue-300'
                aria-label='bogiannidis.gr – Home'
            >
                <img src='/favicon-48.png' alt='' width={32} height={32} />
                <span className='font-mono font-bold text-white'>bogiannidis<span className='bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent'>.gr</span></span>
            </NavLink>

            {/* Desktop Nav */}

            <div className='hidden md:flex items-center gaps-6'>
                <div className='space-x-4 text-sm text-gray-300'>
                    <NavLink  className={( {isActive}) => isActive ? active : base } to='/'>Home</NavLink>
                    <NavLink className={( {isActive}) => isActive ? active : base } to='/projects'>Projects</NavLink>
                    <NavLink className={( {isActive}) => isActive ? active : base } to='/blog'>Blog</NavLink>
                    <NavLink className={( {isActive}) => isActive ? active : base } to='/about'>About</NavLink>
                    <NavLink className={( {isActive}) => isActive ? active : base } to='/contact'>Contact</NavLink>
                </div>
            </div>

            <div className='md:hidden flex items-center gap-4'>
                <button 
                    onClick={() => setMenuOpen(!menuOpen)} 
                    className='text-blue-400 text-xl' 
                    title='Menu'
                >
                    {menuOpen ? <FaTimes/> : <FaBars/>}
                </button>
            </div>
        </div>

        {/* Mobile Nav */}
        {
            menuOpen && (
                <div className='bg-gray-800 border-t border-gray-700 px-6 py-4 space-y-2 space-x-4 text-center md:hidden'>
                    <NavLink  
                        className={( {isActive}) => isActive ? active : base } 
                        to='/' 
                        onClick={() => setMenuOpen(false)}
                    >
                        Home
                    </NavLink>

                    <NavLink 
                        className={( {isActive}) => isActive ? active : base } 
                        to='/projects' 
                        onClick={() => setMenuOpen(false)}
                    >
                        Projects
                    </NavLink>
                    <NavLink 
                        className={( {isActive}) => isActive ? active : base } 
                        to='/blog' 
                        onClick={() => setMenuOpen(false)}
                    >
                        Blog
                    </NavLink>
                    <NavLink 
                        className={( {isActive}) => isActive ? active : base } 
                        to='/about' 
                        onClick={() => setMenuOpen(false)}
                    >
                        About
                    </NavLink>
                    <NavLink 
                        className={( {isActive}) => isActive ? active : base } 
                        to='/contact' 
                        onClick={() => setMenuOpen(false)}
                    >
                        Contact
                    </NavLink>
                </div>
            )
        }
    </nav>
  )
}

export default NavBar