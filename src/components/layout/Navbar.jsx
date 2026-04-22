import { useState, useEffect } from 'react';
import { useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { BsChevronLeft, BsChevronRight } from 'react-icons/bs';
import { GoHomeFill, GoHome } from 'react-icons/go';
import { FiSearch } from 'react-icons/fi';
import { MdOutlineCancel } from 'react-icons/md';
import { BiBell } from 'react-icons/bi';
import { HiOutlineUsers } from 'react-icons/hi';
import { VscChromeMinimize, VscChromeMaximize, VscChromeClose } from 'react-icons/vsc';

export const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  
  const isHome = location.pathname === '/';

  useEffect(() => {
    setQuery(searchParams.get('q') || '');
  }, [searchParams]);

  const handleSearchChange = (e) => {
    const val = e.target.value;
    setQuery(val);
    if (val) {
      if (location.pathname !== '/search') {
        navigate(`/search?q=${encodeURIComponent(val)}`);
      } else {
        setSearchParams({ q: val });
      }
    } else {
      if (location.pathname === '/search') {
        setSearchParams({});
      }
    }
  };

  const handleClear = () => {
    setQuery('');
    if (location.pathname === '/search') {
      setSearchParams({});
    }
  };

  return (
    <header className="h-16 px-4 flex items-center justify-between bg-black text-white shrink-0">
      <div className="flex items-center gap-2">
        <button onClick={() => navigate(-1)} className="w-8 h-8 rounded-full bg-[#121212] hover:bg-[#282828] flex items-center justify-center text-[#B3B3B3] hover:text-white transition-colors">
          <BsChevronLeft className="text-xl" />
        </button>
        <button onClick={() => navigate(1)} className="w-8 h-8 rounded-full bg-[#121212] hover:bg-[#282828] flex items-center justify-center text-[#B3B3B3] hover:text-white transition-colors disabled:opacity-40" disabled>
          <BsChevronRight className="text-xl" />
        </button>
      </div>

      <div className="flex items-center gap-2 flex-1 max-w-[500px] justify-center mx-4">
        <button onClick={() => navigate('/')} className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${isHome ? 'bg-[#282828] text-white' : 'bg-[#121212] hover:bg-[#282828] text-[#B3B3B3] hover:text-white'}`}>
          {isHome ? <GoHomeFill className="text-[28px]" /> : <GoHome className="text-[28px]" />}
        </button>
        
        <div className="relative w-full max-w-[400px] group">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-[22px] text-[#B3B3B3] group-focus-within:text-white transition-colors" />
          <input 
            type="text" 
            value={query}
            onChange={handleSearchChange}
            onFocus={() => { if (location.pathname !== '/search') navigate('/search'); }}
            placeholder="What do you want to play?" 
            className="w-full bg-[#121212] group-hover:bg-[#2a2a2a] group-focus-within:bg-[#2a2a2a] group-hover:border-[#333] transition-all duration-200 border border-transparent rounded-full py-3 px-10 text-[15px] font-medium text-white focus:outline-none focus:border-white shadow-sm"
            style={{ paddingLeft: '44px', paddingRight: '44px' }}
          />
          {query && (
            <button onClick={handleClear} className="absolute right-3 top-1/2 -translate-y-1/2 text-xl text-[#B3B3B3] hover:text-white">
              <MdOutlineCancel />
            </button>
          )}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="flex items-center justify-center w-8 h-8 text-[#B3B3B3] hover:text-white hover:scale-105 transition-all">
          <BiBell className="text-[20px]" />
        </button>
        <button className="flex items-center justify-center w-8 h-8 text-[#B3B3B3] hover:text-white hover:scale-105 transition-all">
          <HiOutlineUsers className="text-[20px]" />
        </button>
        <button className="w-8 h-8 rounded-full bg-[#282828] flex items-center justify-center text-white hover:scale-105 border-[4px] border-[#121212] hover:bg-[#333] transition">
          <span className="text-xs font-bold">M</span>
        </button>
        {/* OS Mock Window Controls */}
        <div className="hidden md:flex items-center gap-3 ml-2 text-[#B3B3B3]">
          <VscChromeMinimize className="cursor-pointer hover:text-white transition" />
          <VscChromeMaximize className="cursor-pointer hover:text-white transition" />
          <VscChromeClose className="cursor-pointer hover:text-white transition" />
        </div>
      </div>
    </header>
  );
};
