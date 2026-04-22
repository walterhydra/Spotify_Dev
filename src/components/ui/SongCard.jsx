import { BsPlayCircleFill, BsPauseCircleFill } from 'react-icons/bs';
import { usePlayer } from '../../hooks/usePlayer';

export const SongCard = ({ item }) => {
  const { currentTrack, isPlaying, play, togglePlay } = usePlayer();
  
  const isCurrentTrack = currentTrack?.id === item.id;

  const handlePlayClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isCurrentTrack) {
      togglePlay();
    } else {
      play(item, [item], 0);
    }
  };

  return (
    <div className="flex items-center bg-[#ffffff12] hover:bg-[#ffffff33] transition-colors duration-200 rounded overflow-hidden cursor-pointer group pr-4 relative">
      <div className="w-16 h-16 min-w-[64px] shadow-[0_8px_24px_rgba(0,0,0,.5)] border-r border-[#282828]">
        <img src={item.coverUrl} alt={item.title} className="w-full h-full object-cover" />
      </div>
      
      <div className="flex-1 overflow-hidden px-4">
        <h3 className="text-white font-bold text-sm md:text-base truncate">{item.title}</h3>
      </div>
      
      <button 
        onClick={handlePlayClick}
        className={`w-12 h-12 flex items-center justify-center bg-spotify text-black rounded-full shadow-xl opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-105 flex-shrink-0
          ${isCurrentTrack && isPlaying ? 'opacity-100' : ''}
        `}
      >
        {isCurrentTrack && isPlaying ? <BsPauseCircleFill className="text-2xl" /> : <BsPlayCircleFill className="text-2xl" />}
      </button>
    </div>
  );
};
