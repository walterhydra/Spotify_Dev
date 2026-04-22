import { NavLink } from 'react-router-dom';
import { GoHome, GoHomeFill } from 'react-icons/go';
import { FiSearch } from 'react-icons/fi';
import { BiLibrary } from 'react-icons/bi';
import { FaSpotify } from 'react-icons/fa';

export const MobileNav = () => {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black to-[#121212]/90 backdrop-blur-md border-t border-[#282828] flex items-center justify-around z-[60] px-4">
      <NavLink to="/" className={({isActive}) => `flex flex-col items-center gap-1 transition-colors duration-200 ${isActive ? 'text-white' : 'text-[#B3B3B3]'}`}>
        {({isActive}) => (
          <>
            {isActive ? <GoHomeFill className="text-2xl" /> : <GoHome className="text-2xl" />}
            <span className="text-[10px] font-medium">Home</span>
          </>
        )}
      </NavLink>
      <NavLink to="/search" className={({isActive}) => `flex flex-col items-center gap-1 transition-colors duration-200 ${isActive ? 'text-white' : 'text-[#B3B3B3]'}`}>
        <FiSearch className="text-2xl" />
        <span className="text-[10px] font-medium">Search</span>
      </NavLink>
      <NavLink to="/library" className={({isActive}) => `flex flex-col items-center gap-1 transition-colors duration-200 ${isActive ? 'text-white' : 'text-[#B3B3B3]'}`}>
        <BiLibrary className="text-2xl" />
        <span className="text-[10px] font-medium">Your Library</span>
      </NavLink>
    </nav>
  );
};
