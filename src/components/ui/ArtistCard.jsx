import { BsPlayCircleFill } from 'react-icons/bs';
import { usePlayer } from '../../hooks/usePlayer';

export const ArtistCard = ({ artist }) => {
  const { playPlaylist } = usePlayer();
  
  const handlePlayClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    // Play top songs
    if (artist.topSongs && artist.topSongs.length > 0) {
      playPlaylist({ songs: artist.topSongs });
    }
  };

  return (
    <div className="w-[180px] min-w-[180px] bg-surface-card hover:bg-surface-hover transition-colors duration-200 p-4 rounded-lg cursor-pointer group flex flex-col relative">
      <div className="w-[148px] h-[148px] relative mb-4 shadow-xl rounded-full overflow-hidden">
        <img src={artist.coverUrl} alt={artist.name} className="w-full h-full object-cover" />
        
        <button 
          onClick={handlePlayClick}
          className="w-12 h-12 flex items-center justify-center bg-spotify text-black rounded-full shadow-xl absolute right-2 bottom-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:scale-105"
        >
          <BsPlayCircleFill className="text-2xl" />
        </button>
      </div>
      
      <h3 className="text-white font-bold truncate mb-1">{artist.name}</h3>
      <p className="text-[#B3B3B3] text-sm truncate">Artist</p>
    </div>
  );
};
