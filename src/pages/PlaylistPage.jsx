import { useParams } from 'react-router-dom';
import { useMemo, useState, useEffect } from 'react';
import { playlists } from '../data/mockData';
import { TrackRow } from '../components/ui/TrackRow';
import { RowSkeleton } from '../components/ui/Skeleton';
import { usePlayer } from '../hooks/usePlayer';
import { BsPlayCircleFill, BsPauseCircleFill, BsThreeDots } from 'react-icons/bs';
import { AiOutlineHeart } from 'react-icons/ai';
import { BiTime } from 'react-icons/bi';
import { FiArrowDownCircle } from 'react-icons/fi';

export const PlaylistPage = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const { currentTrack, isPlaying, playPlaylist, togglePlay } = usePlayer();
  
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, [id]);

  const playlist = useMemo(() => {
    return playlists.find(p => p.id === id) || {
      id: 'unknown',
      name: 'Unknown Playlist',
      description: 'This playlist could not be found.',
      coverUrl: 'https://picsum.photos/300/300?random=1',
      songs: [],
      createdBy: 'Unknown',
      totalDuration: 0,
      type: 'Playlist'
    };
  }, [id]);

  const isCurrentPlaylist = currentTrack && playlist.songs.some(s => s.id === currentTrack.id);

  const formatTotalTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    return hours > 0 ? `${hours} hr ${mins} min` : `${mins} min`;
  };

  const handlePlayClick = () => {
    if (isCurrentPlaylist) {
      togglePlay();
    } else {
      playPlaylist(playlist);
    }
  };

  return (
    <div className="relative min-h-full pb-12">
      <div 
        className="absolute top-0 left-0 right-0 h-[400px] opacity-60 pointer-events-none -z-10"
        style={{
          backgroundImage: `url(${playlist.coverUrl})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'blur(60px)',
          maskImage: 'linear-gradient(to bottom, black 0%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 0%, transparent 100%)'
        }}
      ></div>

      <div className="flex flex-col md:flex-row items-end gap-6 px-6 pt-20 pb-6 relative z-10">
        <div className="w-[192px] h-[192px] md:w-[232px] md:h-[232px] flex-shrink-0 shadow-2xl">
          <img src={playlist.coverUrl} alt={playlist.name} className="w-full h-full object-cover" />
        </div>
        
        <div className="flex flex-col gap-2">
          <span className="text-sm font-bold text-white uppercase">{playlist.type}</span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter w-full truncate pb-2">
            {playlist.name}
          </h1>
          <p className="text-[#B3B3B3] text-sm md:text-base mb-1">{playlist.description}</p>
          <div className="flex items-center gap-1 text-sm text-white font-semibold">
            <div className="w-6 h-6 rounded-full bg-black flex items-center justify-center text-xs ml-1 mr-1">S</div>
            <a href="#" className="hover:underline">{playlist.createdBy}</a>
            <span className="text-[#B3B3B3] font-normal">• 42,912 likes</span>
            <span className="text-[#B3B3B3] font-normal">• {playlist.songs.length} songs, </span>
            <span className="text-[#B3B3B3] font-normal">{formatTotalTime(playlist.totalDuration)}</span>
          </div>
        </div>
      </div>

      <div className="px-6 py-4 flex items-center gap-6 relative z-10 bg-gradient-to-b from-[#181818]/60 to-transparent">
        <button 
          onClick={handlePlayClick}
          className="w-14 h-14 flex items-center justify-center bg-spotify text-black text-2xl rounded-full shadow-xl hover:scale-105 active:scale-95 transition-transform"
        >
          {isCurrentPlaylist && isPlaying ? <BsPauseCircleFill className="text-[56px] absolute" /> : <BsPlayCircleFill className="text-[56px] absolute" />}
        </button>
        <button className="text-[#B3B3B3] hover:text-white transition-colors text-4xl">
          <AiOutlineHeart />
        </button>
        <button className="text-[#B3B3B3] hover:text-white transition-colors text-3xl">
          <FiArrowDownCircle />
        </button>
        <button className="text-[#B3B3B3] hover:text-white transition-colors text-2xl">
          <BsThreeDots />
        </button>
      </div>

      <div className="px-6 mt-4 pb-8">
        <div className="grid grid-cols-[16px_minmax(120px,4fr)_minmax(120px,2fr)_minmax(120px,1fr)_minmax(120px,1fr)] gap-4 px-4 py-2 text-sm text-[#B3B3B3] border-b border-[#ffffff1a] mb-4">
          <div className="text-center">#</div>
          <div>Title</div>
          <div className="hidden md:block">Album</div>
          <div className="hidden lg:block">Date added</div>
          <div className="flex justify-end pr-8 text-lg"><BiTime /></div>
        </div>

        <div className="flex flex-col">
          {loading 
            ? Array.from({ length: 10 }).map((_, i) => <RowSkeleton key={i} />)
            : playlist.songs.map((track, i) => (
              <TrackRow key={track.id} track={track} index={i} contextQueue={playlist.songs} />
            ))
          }
        </div>
      </div>
    </div>
  );
};
