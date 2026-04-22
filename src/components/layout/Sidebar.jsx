import { NavLink } from 'react-router-dom';
import { BiLibrary } from 'react-icons/bi';
import { BsPlus, BsArrowRight } from 'react-icons/bs';
import { FiSearch } from 'react-icons/fi';
import { VscListSelection } from 'react-icons/vsc';
import { userLibrary } from '../../data/mockData';

export const Sidebar = () => {
  return (
    <aside className="w-[300px] flex-col hidden md:flex h-full bg-[#121212] rounded-lg overflow-hidden ml-2">
      <div className="flex-1 flex flex-col min-h-0">
        <div className="p-4 flex flex-col gap-4 shadow-sm z-10 bg-[#121212]">
          {/* Header */}
          <div className="flex items-center justify-between px-2 text-[#B3B3B3]">
            <NavLink to="/library" className="flex items-center gap-3 hover:text-white transition-colors duration-200 font-bold group">
              <VscListSelection className="text-2xl group-hover:text-white transition-colors rotate-90" />
              <span>Your Library</span>
            </NavLink>
            <div className="flex items-center gap-2">
              <button className="h-8 w-8 flex items-center justify-center hover:bg-[#1a1a1a] hover:text-white rounded-full transition-colors">
                <BsPlus className="text-xl" />
              </button>
              <button className="h-8 w-8 flex items-center justify-center hover:bg-[#1a1a1a] hover:text-white rounded-full transition-colors">
                <BsArrowRight className="text-lg" />
              </button>
            </div>
          </div>
          
          {/* Filter Pills */}
          <div className="flex items-center gap-2 px-2 overflow-x-auto scrollbar-hide py-1">
            <button className="bg-[#2a2a2a] text-white text-[13px] font-medium px-4 py-1.5 rounded-full hover:bg-[#333] transition-colors whitespace-nowrap">Playlists</button>
            <button className="bg-[#2a2a2a] text-white text-[13px] font-medium px-4 py-1.5 rounded-full hover:bg-[#333] transition-colors whitespace-nowrap">Podcasts</button>
            <button className="bg-[#2a2a2a] text-white text-[13px] font-medium px-4 py-1.5 rounded-full hover:bg-[#333] transition-colors whitespace-nowrap">Albums</button>
          </div>
          
          {/* Search & Sort */}
          <div className="flex items-center justify-between px-2 pt-1 text-[#B3B3B3]">
            <button className="h-8 w-8 flex items-center justify-center hover:bg-[#2a2a2a] hover:text-white rounded-full transition-colors">
              <FiSearch className="text-[18px]" />
            </button>
            <button className="flex items-center gap-1 text-[13px] hover:text-white transition-colors hover:scale-105 font-medium">
              Recents <VscListSelection className="text-sm" />
            </button>
          </div>
        </div>

        {/* Scrollable Library List */}
        <div className="flex-1 overflow-y-auto px-2 pb-2 scrollbar-hide">
          <NavLink to="/liked-songs" className="flex items-center gap-3 p-2 rounded-md hover:bg-[#1a1a1a] transition-colors group">
            <div className="w-[50px] h-[50px] flex-shrink-0 bg-gradient-to-br from-indigo-500 to-purple-400 flex items-center justify-center rounded shadow-md">
              <svg role="img" height="20" width="20" viewBox="0 0 16 16" fill="white"><path d="M15.724 4.22A4.313 4.313 0 0 0 12.192.814a4.269 4.269 0 0 0-3.622 1.13.837.837 0 0 1-1.14 0 4.272 4.272 0 0 0-6.21 5.855l5.916 7.05a1.128 1.128 0 0 0 1.727 0l5.916-7.05a4.228 4.228 0 0 0 .945-3.577z"></path></svg>
            </div>
            <div className="flex flex-col overflow-hidden">
              <span className="text-white text-[15px] font-medium truncate mb-0.5">Liked Songs</span>
              <span className="text-[13px] text-[#B3B3B3] truncate flex items-center gap-1.5 font-medium">
                <span className="text-spotify text-[11px]">📌</span> Playlist • {userLibrary.likedSongs.length} songs
              </span>
            </div>
          </NavLink>

          <NavLink to="/liked-songs" className="flex items-center gap-3 p-2 rounded-md hover:bg-[#1a1a1a] transition-colors group">
            <div className="w-[50px] h-[50px] flex-shrink-0 bg-[#006450] flex items-center justify-center rounded shadow-md">
               <svg role="img" height="24" width="24" viewBox="0 0 24 24" fill="#1ed760"><path d="M6 3h15v15.167a3.5 3.5 0 1 1-3.5-3.5H19V5H8v13.167a3.5 3.5 0 1 1-3.5-3.5H6V3zm0 13.667H4.5a1.5 1.5 0 1 0 1.5 1.5v-1.5zm13-11.667H8v13.167h.5a1.5 1.5 0 1 0-.5-1.5V5z"></path></svg>
            </div>
            <div className="flex flex-col overflow-hidden">
              <span className="text-white text-[15px] font-medium truncate mb-0.5">Your Episodes</span>
              <span className="text-[13px] text-[#B3B3B3] truncate flex items-center gap-1.5 font-medium">
                 <span className="text-spotify text-[11px]">📌</span> Playlist • Saved & downlo...
              </span>
            </div>
          </NavLink>
          
          <div className="flex items-center gap-3 p-2 rounded-md hover:bg-[#1a1a1a] transition-colors cursor-pointer group">
            <div className="w-[50px] h-[50px] flex-shrink-0 bg-[#333] rounded-full shadow-md overflow-hidden">
               <img src="https://i.scdn.co/image/ab6761610000e5eb46115fb38c3558f62f0f4201" alt="Shankar Mahadevan" />
            </div>
            <div className="flex flex-col overflow-hidden">
              <span className="text-white text-[15px] font-medium truncate mb-0.5">Shankar Mahadevan</span>
              <span className="text-[13px] text-[#B3B3B3] truncate font-medium">
                Artist
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 p-2 rounded-md hover:bg-[#1a1a1a] transition-colors cursor-pointer group">
            <div className="w-[50px] h-[50px] flex-shrink-0 bg-[#333] rounded shadow-md overflow-hidden">
               <img src="https://pickasso.spotifycdn.com/image/ab67c0f00000a48c41ecb20b2203de8baecef067" alt="Punjabi" />
            </div>
            <div className="flex flex-col overflow-hidden">
              <span className="text-white text-[15px] font-medium truncate mb-0.5">PUNJABI</span>
              <span className="text-[13px] text-[#B3B3B3] truncate font-medium">
                Playlist • MILAN
              </span>
            </div>
          </div>

          {userLibrary.playlists.map(pl => (
            <NavLink key={pl.id} to={`/playlist/${pl.id}`} className="flex items-center gap-3 p-2 rounded-md hover:bg-[#1a1a1a] transition-colors group">
              <div className="w-[50px] h-[50px] flex-shrink-0 bg-surface-elevated rounded shadow-md overflow-hidden">
                <img src={pl.coverUrl} alt={pl.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col overflow-hidden">
                <span className="text-white text-[15px] font-medium truncate mb-0.5">{pl.name}</span>
                <span className="text-[13px] text-[#B3B3B3] truncate font-medium">
                  Playlist • {pl.createdBy}
                </span>
              </div>
            </NavLink>
          ))}
        </div>
      </div>
    </aside>
  );
};
