import { useState } from 'react';
import { usePlayer } from '../../hooks/usePlayer';
import { BsPlayFill, BsPauseFill, BsThreeDots } from 'react-icons/bs';
import { AiOutlineHeart, AiFillHeart } from 'react-icons/ai';

export const TrackRow = ({ track, index, contextQueue = null }) => {
  const { currentTrack, isPlaying, play, togglePlay, likedSongs, toggleLike } = usePlayer();
  const [isHovered, setIsHovered] = useState(false);

  const isCurrentTrack = currentTrack?.id === track.id;
  const isLiked = likedSongs.has(track.id);

  const handlePlay = (e) => {
    e.stopPropagation();
    if (isCurrentTrack) {
      togglePlay();
    } else {
      const queue = contextQueue || [track];
      const startIdx = contextQueue ? contextQueue.findIndex(t => t.id === track.id) : 0;
      play(track, queue, startIdx !== -1 ? startIdx : 0);
    }
  };

  const formatTime = (timeInSeconds) => {
    if (isNaN(timeInSeconds)) return "0:00";
    const m = Math.floor(timeInSeconds / 60);
    const s = Math.floor(timeInSeconds % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div 
      className="grid grid-cols-[16px_minmax(120px,4fr)_minmax(120px,2fr)_minmax(120px,1fr)_minmax(120px,1fr)] gap-4 px-4 py-2 hover:bg-[#ffffff1a] rounded-md group text-sm text-[#B3B3B3] items-center cursor-default transition-colors"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onDoubleClick={handlePlay}
    >
      <div className="flex justify-end pr-2 w-8 -ml-2">
        {isHovered || (isCurrentTrack && isPlaying) ? (
          <button onClick={handlePlay} className="text-white">
            {isCurrentTrack && isPlaying ? (
              <div className="flex items-end gap-[2px] h-4 mb-1">
                <div className="w-[3px] bg-spotify animate-eq-1"></div>
                <div className="w-[3px] bg-spotify animate-eq-2"></div>
                <div className="w-[3px] bg-spotify animate-eq-3"></div>
              </div>
            ) : <BsPlayFill className="text-xl -ml-1" />}
          </button>
        ) : (
          <span className={isCurrentTrack ? 'text-spotify' : ''}>{index + 1}</span>
        )}
      </div>

      <div className="flex items-center gap-3 overflow-hidden">
        <img src={track.coverUrl} alt="" className="w-10 h-10 object-cover flex-shrink-0 shadow" />
        <div className="flex flex-col truncate">
          <span className={`truncate text-base ${isCurrentTrack ? 'text-spotify' : 'text-white group-hover:underline'}`}>
            {track.title}
          </span>
          <span className="truncate group-hover:text-white transition-colors">{track.artist}</span>
        </div>
      </div>

      <div className="truncate hidden md:block group-hover:text-white transition-colors cursor-pointer hover:underline">
        {track.album}
      </div>

      <div className="truncate hidden lg:block">
        {track.addedAt || 'Oct 1, 2023'}
      </div>

      <div className="flex items-center justify-end gap-4 overflow-visible">
        <button 
          onClick={() => toggleLike(track.id)}
          className={`hover:text-white transition-colors ${isLiked ? 'opacity-100 text-spotify' : 'opacity-0 group-hover:opacity-100'}`}
        >
          {isLiked ? <AiFillHeart className="text-lg" /> : <AiOutlineHeart className="text-lg" />}
        </button>
        <div className="tabular-nums">{formatTime(track.duration)}</div>
        <button className="opacity-0 group-hover:opacity-100 hover:text-white">
          <BsThreeDots className="text-lg" />
        </button>
      </div>
    </div>
  );
};
