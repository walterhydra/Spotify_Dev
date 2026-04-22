import { useParams } from 'react-router-dom';
import { useMemo, useState, useEffect } from 'react';
import { albums } from '../data/mockData';
import { TrackRow } from '../components/ui/TrackRow';
import { RowSkeleton } from '../components/ui/Skeleton';
import { usePlayer } from '../hooks/usePlayer';
import { BsPlayCircleFill, BsPauseCircleFill, BsThreeDots } from 'react-icons/bs';
import { AiOutlineHeart } from 'react-icons/ai';
import { BiTime } from 'react-icons/bi';
import { FiArrowDownCircle } from 'react-icons/fi';

export const AlbumPage = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const { currentTrack, isPlaying, playPlaylist, togglePlay } = usePlayer();
  
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, [id]);

  const album = useMemo(() => {
    return albums.find(a => a.id === id) || albums[0];
  }, [id]);

  const isCurrentAlbum = currentTrack && album.songs.some(s => s.id === currentTrack.id);

  return (
    <div className="relative min-h-full pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-end gap-6 px-6 pt-20 pb-6 relative z-10 bg-gradient-to-b from-[#404040] to-surface-DEFAULT">
        <div className="w-[192px] h-[192px] md:w-[232px] md:h-[232px] flex-shrink-0 shadow-2xl">
          <img src={album.coverUrl} alt={album.title} className="w-full h-full object-cover" />
        </div>
        
        <div className="flex flex-col gap-2">
          <span className="text-sm font-bold text-white uppercase">{album.type}</span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter w-full truncate pb-2">
            {album.title}
          </h1>
          <div className="flex items-center gap-1 text-sm text-white font-semibold">
            <span className="hover:underline cursor-pointer">{album.artist}</span>
            <span className="text-[#B3B3B3] font-normal">• {album.year} • {album.songs.length} songs</span>
          </div>
        </div>
      </div>

      {/* Action Bar */}
      <div className="px-6 py-4 flex items-center gap-6 relative z-10 bg-surface-DEFAULT">
        <button 
          onClick={() => isCurrentAlbum ? togglePlay() : playPlaylist(album)}
          className="w-14 h-14 flex items-center justify-center bg-spotify text-black text-2xl rounded-full shadow-xl hover:scale-105 active:scale-95 transition-transform"
        >
          {isCurrentAlbum && isPlaying ? <BsPauseCircleFill className="text-[56px] absolute" /> : <BsPlayCircleFill className="text-[56px] absolute" />}
        </button>
        <button className="text-[#B3B3B3] hover:text-white transition-colors text-4xl">
          <AiOutlineHeart />
        </button>
        <button className="text-[#B3B3B3] hover:text-white transition-colors text-2xl">
          <BsThreeDots />
        </button>
      </div>

      {/* Track List */}
      <div className="px-6 mt-4 pb-8 bg-surface-DEFAULT">
        <div className="grid grid-cols-[16px_minmax(120px,4fr)_minmax(120px,1fr)] gap-4 px-4 py-2 text-sm text-[#B3B3B3] border-b border-[#ffffff1a] mb-4">
          <div className="text-center">#</div>
          <div>Title</div>
          <div className="flex justify-end pr-8 text-lg"><BiTime /></div>
        </div>

        <div className="flex flex-col">
          {loading 
            ? Array.from({ length: 5 }).map((_, i) => <RowSkeleton key={i} />)
            : album.songs.map((track, i) => (
              <TrackRow key={track.id} track={track} index={i} contextQueue={album.songs} />
            ))
          }
        </div>
      </div>
    </div>
  );
};
