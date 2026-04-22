import { useMemo } from 'react';
import { usePlayer } from '../hooks/usePlayer';
import { TrackRow } from '../components/ui/TrackRow';
import { BsPlayCircleFill, BsPauseCircleFill } from 'react-icons/bs';
import { BiTime } from 'react-icons/bi';
import { songs as ALL_SONGS } from '../data/mockData';

export const LikedSongs = () => {
  const { currentTrack, isPlaying, playPlaylist, togglePlay, likedSongs } = usePlayer();
  
  // Create a mock playlist from liked tracks.
  // We need the actual track objects which we can import from mockData for simplicity,
  // or normally we would fetch them by ID.
  const likedTracks = useMemo(() => {
    return Array.from(likedSongs).map(id => ALL_SONGS.find(s => s.id === id)).filter(Boolean);
  }, [likedSongs]);
  
  const playlist = {
    id: 'liked-songs',
    name: 'Liked Songs',
    songs: likedTracks,
  };

  const isCurrentPlaylist = currentTrack && likedTracks.some(s => s.id === currentTrack.id);

  return (
    <div className="relative min-h-full pb-12">
      <div className="flex flex-col md:flex-row items-end gap-6 px-6 pt-20 pb-6 relative z-10 bg-gradient-to-b from-[#5038a0] to-surface-DEFAULT">
        <div className="w-[192px] h-[192px] md:w-[232px] md:h-[232px] flex-shrink-0 shadow-2xl bg-gradient-to-br from-indigo-600 to-indigo-300 flex items-center justify-center rounded">
          <svg role="img" height="64" width="64" viewBox="0 0 16 16" fill="white"><path d="M15.724 4.22A4.313 4.313 0 0 0 12.192.814a4.269 4.269 0 0 0-3.622 1.13.837.837 0 0 1-1.14 0 4.272 4.272 0 0 0-6.21 5.855l5.916 7.05a1.128 1.128 0 0 0 1.727 0l5.916-7.05a4.228 4.228 0 0 0 .945-3.577z"></path></svg>
        </div>
        
        <div className="flex flex-col gap-2">
          <span className="text-sm font-bold text-white uppercase">Playlist</span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter w-full truncate pb-2">
            Liked Songs
          </h1>
          <div className="flex items-center gap-1 text-sm text-white font-semibold">
            <span className="text-white hover:underline cursor-pointer">You</span>
            <span className="text-[#B3B3B3] font-normal">• {likedTracks.length} songs</span>
          </div>
        </div>
      </div>

      <div className="px-6 py-4 flex items-center gap-6 relative z-10 bg-surface-DEFAULT">
        <button 
          onClick={() => isCurrentPlaylist ? togglePlay() : playPlaylist(playlist)}
          className="w-14 h-14 flex items-center justify-center bg-spotify text-black text-2xl rounded-full shadow-xl hover:scale-105 active:scale-95 transition-transform"
        >
          {isCurrentPlaylist && isPlaying ? <BsPauseCircleFill className="text-[56px] absolute" /> : <BsPlayCircleFill className="text-[56px] absolute" />}
        </button>
      </div>

      <div className="px-6 mt-4 pb-8 bg-surface-DEFAULT">
        <div className="grid grid-cols-[16px_minmax(120px,4fr)_minmax(120px,2fr)_minmax(120px,1fr)_minmax(120px,1fr)] gap-4 px-4 py-2 text-sm text-[#B3B3B3] border-b border-[#ffffff1a] mb-4">
          <div className="text-center">#</div>
          <div>Title</div>
          <div className="hidden md:block">Album</div>
          <div className="hidden lg:block">Date added</div>
          <div className="flex justify-end pr-8 text-lg"><BiTime /></div>
        </div>

        <div className="flex flex-col">
          {likedTracks.map((track, i) => (
            <TrackRow key={track.id} track={track} index={i} contextQueue={likedTracks} />
          ))}
        </div>
      </div>
    </div>
  );
};
