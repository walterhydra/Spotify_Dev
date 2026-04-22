import { useState } from 'react';
import { BsSearch, BsListUl, BsGrid } from 'react-icons/bs';
import { BiPlay } from 'react-icons/bi';
import { userLibrary } from '../data/mockData';
import { useNavigate } from 'react-router-dom';

export const Library = () => {
  const [activeFilter, setActiveFilter] = useState('Playlists');
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'grid'
  const navigate = useNavigate();

  const filters = ['Playlists', 'Artists', 'Albums', 'Podcasts & Shows'];

  const allItems = [
    { ...userLibrary.likedSongs, id: 'liked', name: 'Liked Songs', type: 'Playlist', owner: 'You', coverUrl: 'https://misc.scdn.co/liked-songs/liked-songs-64.png', isLiked: true },
    ...userLibrary.playlists.map(p => ({ ...p, type: 'Playlist', owner: p.createdBy })),
  ];

  return (
    <div className="px-6 pt-6 pb-12 min-h-full">
      <div className="flex items-center gap-3 mb-6">
        {filters.map(filter => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors
              ${activeFilter === filter 
                ? 'bg-white text-black' 
                : 'bg-[#2A2A2A] text-white hover:bg-[#333]'}`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between mb-4">
        <button className="flex items-center gap-2 hover:text-white text-[#B3B3B3] transition-colors">
          <BsSearch className="text-lg" />
        </button>
        <div className="flex items-center gap-4 text-[#B3B3B3]">
          <span className="text-sm font-semibold hover:text-white transition-colors cursor-pointer">Recents</span>
          <button 
            onClick={() => setViewMode(v => v === 'list' ? 'grid' : 'list')} 
            className="hover:text-white transition-colors"
          >
            {viewMode === 'list' ? <BsListUl className="text-xl" /> : <BsGrid className="text-lg" />}
          </button>
        </div>
      </div>

      <div className={`mt-2 ${viewMode === 'grid' ? 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4' : 'flex flex-col'}`}>
        {allItems.map((item, i) => (
          <div 
            key={item.id}
            onClick={() => navigate(item.isLiked ? '/liked-songs' : `/playlist/${item.id}`)}
            className={`group cursor-pointer rounded-md transition-colors 
              ${viewMode === 'grid' 
                ? 'bg-[#181818] hover:bg-[#282828] p-4 relative' 
                : 'flex items-center gap-4 p-2 hover:bg-[#ffffff1a]'}`}
          >
            <div className={`${viewMode === 'grid' ? 'w-full aspect-square mb-4' : 'w-12 h-12 flex-shrink-0'} relative overflow-hidden rounded ${item.type === 'Artist' ? 'rounded-full' : ''}`}>
              {item.isLiked ? (
                <div className="w-full h-full bg-gradient-to-br from-indigo-600 to-indigo-300 flex items-center justify-center">
                  <svg role="img" height={viewMode==='grid'?'64':'24'} width={viewMode==='grid'?'64':'24'} viewBox="0 0 16 16" fill="white"><path d="M15.724 4.22A4.313 4.313 0 0 0 12.192.814a4.269 4.269 0 0 0-3.622 1.13.837.837 0 0 1-1.14 0 4.272 4.272 0 0 0-6.21 5.855l5.916 7.05a1.128 1.128 0 0 0 1.727 0l5.916-7.05a4.228 4.228 0 0 0 .945-3.577z"></path></svg>
                </div>
              ) : (
                <img src={item.coverUrl} alt={item.name} className="w-full h-full object-cover shadow" />
              )}
              
              {viewMode === 'grid' && (
                <button className="w-12 h-12 flex items-center justify-center bg-spotify text-black rounded-full shadow-xl absolute right-2 bottom-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:scale-105">
                  <BiPlay className="text-3xl" />
                </button>
              )}
            </div>

            <div className={`flex flex-col ${viewMode === 'grid' ? '' : 'flex-1'}`}>
              <span className={`text-white font-bold truncate ${viewMode === 'grid' ? 'mb-1 text-base' : 'text-base'}`}>
                {item.name}
              </span>
              <span className={`text-sm text-[#B3B3B3] truncate ${viewMode === 'list' && 'group-hover:text-white transition-colors'}`}>
                {item.type} • {item.owner}
              </span>
            </div>

            {viewMode === 'list' && (
              <div className="text-sm text-[#B3B3B3] hidden md:block w-32 text-right">
                {i === 0 ? '2 hours ago' : `${i} days ago`}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
