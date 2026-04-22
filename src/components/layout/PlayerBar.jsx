import { useState } from 'react';
import { usePlayer } from '../../hooks/usePlayer';
import { 
  BsPlayCircleFill, 
  BsPauseCircleFill, 
  BsShuffle, 
  BsVolumeMute, 
  BsVolumeUp, 
  BsPlayFill, 
  BsPauseFill,
  BsChevronUp
} from 'react-icons/bs';
import { IoPlaySkipBack, IoPlaySkipForward } from 'react-icons/io5';
import { FiRepeat } from 'react-icons/fi';
import { AiOutlineHeart, AiFillHeart } from 'react-icons/ai';
import { HiOutlineQueueList } from 'react-icons/hi2';
import { TbMicrophone2 } from 'react-icons/tb';
import { MdOutlineDevices, MdOutlineMonitor, MdOutlinePictureInPicture } from 'react-icons/md';
import { BiExpandAlt } from 'react-icons/bi';
import { ProgressBar } from '../ui/ProgressBar';
import { VolumeSlider } from '../ui/VolumeSlider';

export const PlayerBar = () => {
  const {
    currentTrack, isPlaying, currentTime, duration,
    volume, isMuted, isShuffle, repeatMode, likedSongs,
    togglePlay, next, previous, seek, setVolume, toggleMute, 
    toggleShuffle, cycleRepeat, toggleLike
  } = usePlayer();

  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  const minSwipeDistance = 50;

  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => setTouchEnd(e.targetTouches[0].clientX);

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    if (isLeftSwipe) next();
    if (isRightSwipe) previous();
  };

  if (!currentTrack) {
    return <div className="h-[90px] w-full bg-black border-t border-[#282828] z-50 px-4 hidden md:block"></div>;
  }

  const formatTime = (timeInSeconds) => {
    if (isNaN(timeInSeconds)) return "0:00";
    const m = Math.floor(timeInSeconds / 60);
    const s = Math.floor(timeInSeconds % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const isLiked = likedSongs.has(currentTrack.id);

  return (
    <footer 
      className="h-[90px] w-full bg-black border-t border-[#282828] z-50 px-4 flex items-center justify-between pb-2 md:pb-0 select-none touch-none md:touch-auto relative"
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      {/* Left: Now Playing */}
      <div className="flex items-center w-[30%] min-w-[180px] gap-4">
        <div className="w-14 h-14 rounded shadow flex-shrink-0 group relative overflow-hidden">
          <img src={currentTrack.coverUrl} alt="Cover" className="w-full h-full object-cover" />
          <button className="absolute top-1 right-1 bg-black/50 hover:bg-black/80 rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
            <BsChevronUp className="text-white text-[10px]" />
          </button>
        </div>
        <div className="flex flex-col truncate">
          <div className="text-sm text-white hover:underline truncate cursor-pointer">{currentTrack.title}</div>
          <div className="text-xs text-[#B3B3B3] hover:underline hover:text-white truncate cursor-pointer">{currentTrack.artist}</div>
        </div>
        <button onClick={() => toggleLike(currentTrack.id)} className="text-[#B3B3B3] hover:text-white transition-colors ml-2">
          {isLiked ? <AiFillHeart className="text-xl text-spotify animate-bounce-short" /> : <AiOutlineHeart className="text-xl" />}
        </button>
      </div>

      {/* Center: Controls */}
      <div className="flex flex-col items-center justify-center max-w-[722px] w-[40%]">
        <div className="flex items-center gap-6 mb-2">
          <button onClick={toggleShuffle} className={`text-xl transition-colors hidden md:block ${isShuffle ? 'text-spotify custom-dot-active' : 'text-[#B3B3B3] hover:text-white'}`}>
            <BsShuffle />
          </button>
          <button onClick={previous} className="text-[#B3B3B3] hover:text-white transition-colors text-2xl hidden md:block">
            <IoPlaySkipBack />
          </button>
          <button onClick={togglePlay} className="text-white hover:scale-105 active:scale-95 transition-transform text-[32px]">
            {isPlaying ? <BsPauseCircleFill /> : <BsPlayCircleFill />}
          </button>
          <button onClick={next} className="text-[#B3B3B3] hover:text-white transition-colors text-2xl">
            <IoPlaySkipForward />
          </button>
          <button onClick={cycleRepeat} className={`text-xl transition-colors hidden md:block ${repeatMode !== 'off' ? 'text-spotify custom-dot-active relative' : 'text-[#B3B3B3] hover:text-white'}`}>
            <FiRepeat />
            {repeatMode === 'one' && <span className="absolute -bottom-1 -right-1 text-[8px] font-bold bg-black rounded-full px-0.5" style={{lineHeight: 1}}>1</span>}
          </button>
        </div>
        <div className="w-full flex items-center gap-2 text-xs text-[#B3B3B3] md:px-0 px-2">
          <span className="min-w-[40px] text-right hidden md:block">{formatTime(currentTime)}</span>
          <ProgressBar currentTime={currentTime} duration={duration || currentTrack.duration} onSeek={seek} />
          <span className="min-w-[40px] hidden md:block">{formatTime(duration || currentTrack.duration)}</span>
        </div>
      </div>

      {/* Right: Extras & Volume */}
      <div className="flex items-center justify-end w-[30%] min-w-[180px] gap-3 text-[#B3B3B3]">
        <button className="hover:text-white transition-colors hidden lg:block"><TbMicrophone2 className="text-lg"/></button>
        <button className="hover:text-white transition-colors hidden lg:block"><HiOutlineQueueList className="text-lg"/></button>
        <button className="hover:text-white transition-colors hidden md:block"><MdOutlineDevices className="text-lg"/></button>
        
        <div className="items-center gap-2 w-32 group hidden md:flex">
          <button onClick={toggleMute} className="hover:text-white transition-colors">
            {isMuted || volume === 0 ? <BsVolumeMute className="text-xl"/> : <BsVolumeUp className="text-xl"/>}
          </button>
          <VolumeSlider volume={isMuted ? 0 : volume} setVolume={setVolume} />
        </div>
        
        <button className="hover:text-white transition-colors hidden md:block"><MdOutlinePictureInPicture className="text-lg"/></button>
        <button className="hover:text-white transition-colors hidden md:block"><MdOutlineMonitor className="text-lg"/></button>
        <button className="hover:text-white transition-colors hidden md:block"><BiExpandAlt className="text-lg"/></button>
      </div>
    </footer>
  );
};
