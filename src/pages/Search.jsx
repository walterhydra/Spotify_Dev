import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FiSearch } from 'react-icons/fi';
import { MdClear } from 'react-icons/md';
import { genres, songs as mockSongs, artists as mockArtists, playlists as mockPlaylists, albums as mockAlbums } from '../data/mockData';
import { fetchSongs } from '../services/api';
import { TrackRow } from '../components/ui/TrackRow';
import { PlaylistCard } from '../components/ui/PlaylistCard';
import { ArtistCard } from '../components/ui/ArtistCard';
import { usePlayer } from '../hooks/usePlayer';
import { BsPlayCircleFill } from 'react-icons/bs';

export const Search = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [debouncedQuery, setDebouncedQuery] = useState(query);
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState(null);
  const { play } = usePlayer();

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), 500);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    const performSearch = async () => {
      if (!debouncedQuery.trim()) {
        setSearchResults(null);
        return;
      }
      
      setIsSearching(true);
      try {
        const fetchedSongs = await fetchSongs(debouncedQuery);
        
        // Mocking other categories since API mostly returns songs for this endpoint
        const q = debouncedQuery.toLowerCase();
        setSearchResults({
          songs: fetchedSongs,
          artists: mockArtists.filter(a => a.name.toLowerCase().includes(q)),
          playlists: mockPlaylists.filter(p => p.name.toLowerCase().includes(q)),
          albums: mockAlbums.filter(a => a.title.toLowerCase().includes(q) || a.artist.toLowerCase().includes(q))
        });
      } catch (error) {
        console.error(error);
      } finally {
        setIsSearching(false);
      }
    };
    
    performSearch();
  }, [debouncedQuery]);

  const handleClear = () => {
    setQuery('');
    setSearchResults(null);
  };

  const results = searchResults;

  const topResult = results && (
    results.artists[0] || results.songs[0] || results.playlists[0]
  );
  
  const topResultIsArtist = topResult && topResult.type === 'Artist';

  return (
    <div className="px-6 pt-4 pb-12 min-h-full">

      {!query.trim() ? (
        <div>
          <h2 className="text-2xl font-bold text-white mb-6 tracking-tight">Browse all</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {genres.map(genre => (
              <div 
                key={genre.id} 
                className={`${genre.color} rounded-xl p-4 h-48 relative overflow-hidden cursor-pointer hover:scale-105 transition-transform duration-300 shadow-xl group`}
              >
                <h3 className="text-white font-bold text-2xl tracking-tight">{genre.name}</h3>
                <img 
                  src={genre.image} 
                  alt={genre.name} 
                  className="w-24 h-24 absolute -bottom-4 -right-4 rotate-[25deg] shadow-2xl group-hover:scale-110 transition-transform duration-300" 
                />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-10">
          
          {isSearching ? (
             <div className="flex items-center justify-center h-40">
               <span className="text-white text-lg">Searching the globe...</span>
             </div>
          ) : results && (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-6">
                {/* Top Result */}
                {topResult && (
              <div>
                <h2 className="text-2xl font-bold text-white mb-4">Top result</h2>
                <div className="bg-[#181818] hover:bg-[#282828] transition-colors p-5 rounded-lg cursor-pointer group relative h-64 flex flex-col justify-between">
                  {topResultIsArtist ? (
                    <img src={topResult.coverUrl} className="w-24 h-24 rounded-full shadow-lg object-cover mb-4" />
                  ) : (
                    <img src={topResult.coverUrl} className="w-24 h-24 rounded shadow-lg object-cover mb-4" />
                  )}
                  
                  <div>
                    <h3 className="text-[32px] font-bold text-white truncate mb-1">{topResult.title || topResult.name}</h3>
                    <div className="flex items-center gap-2">
                      <span className="bg-[#121212] px-3 py-1 rounded-full text-sm font-bold text-white capitalize">{topResult.type || 'Song'}</span>
                      {topResult.artist && <span className="text-sm font-bold text-white">{topResult.artist}</span>}
                    </div>
                  </div>
                  
                  <button 
                    onClick={(e) => { e.stopPropagation(); play(topResultIsArtist ? topResult.topSongs[0] : topResult); }}
                    className="w-14 h-14 flex items-center justify-center bg-spotify text-black rounded-full shadow-xl absolute right-5 bottom-5 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:scale-105"
                  >
                    <BsPlayCircleFill className="text-[40px]" />
                  </button>
                </div>
              </div>
            )}
            
            {/* Songs */}
            {results.songs.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-white mb-4">Songs</h2>
                <div className="flex flex-col gap-1">
                  {results.songs.slice(0, 4).map((song, i) => (
                    <TrackRow key={song.id} track={song} index={i} contextQueue={results.songs} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Artists */}
          {results.artists.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Artists</h2>
              <div className="flex gap-6 overflow-x-auto scrollbar-hide pb-4">
                {results.artists.map(artist => (
                  <ArtistCard key={artist.id} artist={artist} />
                ))}
              </div>
            </div>
          )}
          
          {/* Playlists */}
          {results.playlists.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Playlists</h2>
              <div className="flex gap-6 overflow-x-auto scrollbar-hide pb-4">
                {results.playlists.map(pl => (
                  <PlaylistCard key={pl.id} item={pl} />
                ))}
              </div>
            </div>
          )}

            </>
          )}
        </div>
      )}
    </div>
  );
};
