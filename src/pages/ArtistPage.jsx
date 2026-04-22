import { useParams } from 'react-router-dom';
import { useMemo, useState, useEffect } from 'react';
import { artists, songs, albums as mockAlbums } from '../data/mockData';
import { TrackRow } from '../components/ui/TrackRow';
import { RowSkeleton } from '../components/ui/Skeleton';
import { PlaylistCard } from '../components/ui/PlaylistCard';
import { usePlayer } from '../hooks/usePlayer';
import { BsPlayCircleFill, BsPauseCircleFill, BsThreeDots } from 'react-icons/bs';

export const ArtistPage = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const { currentTrack, isPlaying, playPlaylist, togglePlay } = usePlayer();

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, [id]);

  const artist = useMemo(() => {
    return artists.find(a => a.id === id) || artists[0];
  }, [id]);

  const discography = useMemo(() => {
    return mockAlbums.filter(a => a.artist === artist.name);
  }, [artist]);

  const isCurrentArtist = currentTrack && artist.topSongs.some(s => s.id === currentTrack.id);

  const handlePlayClick = () => {
    if (isCurrentArtist) {
      togglePlay();
    } else {
      playPlaylist({ songs: artist.topSongs });
    }
  };

  return (
    <div className="relative min-h-full pb-12">
      <div 
        className="w-full h-[340px] md:h-[400px] relative -mt-16 z-0 flex items-end"
        style={{
          backgroundImage: `url(${artist.coverUrl})`,
          backgroundSize: 'cover',
          backgroundPosition: '50% 15%'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-surface-DEFAULT via-[#121212a0] to-transparent"></div>
        <div className="relative z-10 px-6 pb-8">
          <div className="flex items-center gap-2 text-white mb-2">
            <svg role="img" height="24" width="24" viewBox="0 0 24 24" fill="#3D91F4"><path d="M10.814.5a1.658 1.658 0 0 1 2.372 0l2.512 2.572 3.595-.043a1.658 1.658 0 0 1 1.678 1.678l-.043 3.595 2.572 2.512a1.658 1.658 0 0 1 0 2.372l-2.572 2.512.043 3.595a1.658 1.658 0 0 1-1.678 1.678l-3.595-.043-2.512 2.572a1.658 1.658 0 0 1-2.372 0l-2.512-2.572-3.595.043a1.658 1.658 0 0 1-1.678-1.678l.043-3.595L.5 13.186a1.658 1.658 0 0 1 0-2.372l2.572-2.512-.043-3.595a1.658 1.658 0 0 1 1.678-1.678l3.595.043L10.814.5zm6.584 9.12a1 1 0 0 0-1.414-1.413l-6.011 6.01-1.894-1.893a1 1 0 0 0-1.414 1.414l3.308 3.308 7.425-7.425z"></path></svg>
            <span className="text-sm font-semibold">Verified Artist</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter w-full truncate mb-6">
            {artist.name}
          </h1>
          <p className="text-base text-white font-semibold">
            {artist.monthlyListeners.toLocaleString()} monthly listeners
          </p>
        </div>
      </div>

      <div className="px-6 py-4 flex items-center gap-6 relative z-10 -mt-2">
        <button 
          onClick={handlePlayClick}
          className="w-14 h-14 flex items-center justify-center bg-spotify text-black text-2xl rounded-full shadow-xl hover:scale-105 active:scale-95 transition-transform"
        >
          {isCurrentArtist && isPlaying ? <BsPauseCircleFill className="text-[56px] absolute" /> : <BsPlayCircleFill className="text-[56px] absolute" />}
        </button>
        <button className="text-white border border-[#878787] hover:border-white rounded-full px-4 py-1 font-bold text-sm tracking-widest transition-colors uppercase">
          Follow
        </button>
        <button className="text-[#B3B3B3] hover:text-white transition-colors text-2xl">
          <BsThreeDots />
        </button>
      </div>

      <div className="px-6 grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-8 mt-4">
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">Popular</h2>
          <div className="flex flex-col">
            {loading 
              ? Array.from({ length: 5 }).map((_, i) => <RowSkeleton key={i} />)
              : artist.topSongs.slice(0, 5).map((track, i) => (
                <div key={track.id} className="grid grid-cols-[16px_minmax(120px,4fr)_minmax(100px,1fr)_minmax(60px,1fr)] gap-4 px-4 py-2 hover:bg-[#ffffff1a] rounded text-sm text-[#B3B3B3] items-center cursor-default group transition-colors">
                  <div className="flex justify-end w-8 -ml-2 group-hover:block relative">
                    <span className="group-hover:hidden">{i + 1}</span>
                    <button onClick={() => playPlaylist({songs: artist.topSongs}, i)} className="text-white hidden group-hover:block absolute top-1/2 left-[18px] -translate-x-1/2 -translate-y-1/2">
                      {currentTrack?.id === track.id && isPlaying ? <BsPauseCircleFill className="text-lg" /> : <BsPlayCircleFill className="text-lg" />}
                    </button>
                  </div>
                  <div className="flex items-center gap-3">
                    <img src={track.coverUrl} className="w-10 h-10 object-cover shadow" />
                    <span className={`truncate text-base ${currentTrack?.id === track.id ? 'text-spotify' : 'text-white group-hover:underline'}`}>
                      {track.title}
                    </span>
                  </div>
                  <div className="text-right truncate">{track.plays.toLocaleString()}</div>
                  <div className="text-right truncate tabular-nums">{Math.floor(track.duration/60)}:{(track.duration%60).toString().padStart(2, '0')}</div>
                </div>
              ))
            }
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-white mb-4">Artist Pick</h2>
          {discography[0] && (
            <div className="flex gap-4 group cursor-pointer">
              <img src={discography[0].coverUrl} className="w-20 h-20 shadow object-cover rounded" />
              <div className="flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-1">
                  <img src={artist.coverUrl} className="w-6 h-6 rounded-full object-cover" />
                  <span className="text-sm font-bold text-white">Posted By {artist.name}</span>
                </div>
                <a href="#" className="text-sm text-white hover:underline truncate group-hover:underline">{discography[0].title}</a>
                <span className="text-xs text-[#B3B3B3]">Album</span>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="px-6 mt-10">
        <h2 className="text-2xl font-bold text-white mb-4 hover:underline cursor-pointer">Discography</h2>
        <div className="flex gap-6 overflow-x-auto scrollbar-hide pb-4">
          {discography.map(a => (
            <PlaylistCard key={a.id} item={{...a, description: `${a.year} • ${a.type}`}} />
          ))}
        </div>
      </div>
      
      <div className="px-6 mt-8">
        <h2 className="text-2xl font-bold text-white mb-4">About</h2>
        <div className="bg-[#282828] hover:bg-[#333] transition-colors rounded-xl p-8 cursor-pointer relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-indigo-500/20 to-transparent rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl flex items-center justify-center">
          </div>
          <div className="relative z-10 max-w-2xl">
            <h3 className="text-white text-xl font-bold mb-4">{artist.monthlyListeners.toLocaleString()} monthly listeners</h3>
            <p className="text-[#B3B3B3] line-clamp-3 text-base leading-relaxed group-hover:text-white transition-colors">{artist.bio}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
