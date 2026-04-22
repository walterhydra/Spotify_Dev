import { BsPlayCircleFill, BsPauseCircleFill } from 'react-icons/bs';
import { usePlayer } from '../../hooks/usePlayer';

export const PlaylistCard = ({ item }) => {
  const { currentTrack, isPlaying, togglePlay, playPlaylist } = usePlayer();
  // We'll consider it playing if the current track belongs to this playlist.
  // For simplicity, we just use a generic play icon logic.
  
  const handlePlayClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    playPlaylist(item);
  };

  return (
    <div className="w-[180px] min-w-[180px] bg-surface-card hover:bg-surface-hover transition-colors duration-200 p-4 rounded-lg cursor-pointer group flex flex-col relative">
      <div className="w-[148px] h-[148px] relative mb-4 shadow rounded-md overflow-hidden group-hover:shadow-[0_8px_24px_rgba(0,0,0,.5)] transition-shadow">
        <img src={item.coverUrl || item.image} alt={item.name} className="w-full h-full object-cover" />
        
        {/* Spotify badge overlay on top left */}
        <div className="absolute top-2 left-2 w-4 h-4 bg-[#1ed760] rounded-full flex items-center justify-center p-[2px]">
           <svg role="img" viewBox="0 0 24 24" fill="black"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.24 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.24 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.6.18-1.2.72-1.38 4.26-1.26 11.28-1.02 15.72 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"></path></svg>
        </div>

        <button 
          onClick={handlePlayClick}
          className="w-12 h-12 flex items-center justify-center bg-spotify text-black rounded-full shadow-xl absolute right-2 bottom-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:scale-105"
        >
          <BsPlayCircleFill className="text-[48px]" />
        </button>
      </div>
      
      <h3 className="text-white font-bold truncate mb-1">{item.name || item.title}</h3>
      <p className="text-[#B3B3B3] text-sm line-clamp-2">
        {item.description || (item.owner && `By ${item.owner}`) || item.artist}
      </p>
    </div>
  );
};
