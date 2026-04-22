import { useState, useEffect } from 'react';
import { SongCard } from '../components/ui/SongCard';
import { PlaylistCard } from '../components/ui/PlaylistCard';
import { ArtistCard } from '../components/ui/ArtistCard';
import { CardSkeleton } from '../components/ui/Skeleton';
import { featuredPlaylists, madeForYou, newReleases, artists as mockArtists } from '../data/mockData';
import { fetchSongs } from '../services/api';
import { Link } from 'react-router-dom';

export const Home = () => {
  const [greeting, setGreeting] = useState('');
  const [loading, setLoading] = useState(true);

  const [topSongs, setTopSongs] = useState([]);
  const [regionalSongs, setRegionalSongs] = useState([]);

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good morning');
    else if (hour < 18) setGreeting('Good afternoon');
    else setGreeting('Good evening');

    const loadData = async () => {
      try {
         const [hindiSongs, punjabiSongs] = await Promise.all([
           fetchSongs('hindi pop top'),
           fetchSongs('punjabi hits')
         ]);
         
         setTopSongs(hindiSongs.slice(0, 8));
         setRegionalSongs(punjabiSongs.slice(0, 5));
      } catch(e) {
         console.error(e);
      } finally {
         setLoading(false);
      }
    };
    
    loadData();
  }, []);

  const Section = ({ title, items, Comp, showAll = true }) => (
    <section className="mb-8">
      <div className="flex items-center justify-between mb-4 px-6 mt-6">
        <h2 className="text-2xl font-bold text-white hover:underline cursor-pointer">{title}</h2>
        {showAll && <Link to="#" className="text-sm font-bold text-[#B3B3B3] hover:underline">Show all</Link>}
      </div>
      <div className="flex gap-6 overflow-x-auto scrollbar-hide px-6 pb-4">
        {loading 
          ? Array.from({ length: 5 }).map((_, i) => <CardSkeleton key={i} />)
          : items.map(item => (
            <Comp key={item.id} item={item} artist={item} />
          ))
        }
      </div>
    </section>
  );

  return (
    <div className="flex-1 w-full pb-8">
      {/* Hero Banner matched from image */}
      <div className="px-6 pt-6 pb-2">
        <div className="bg-[#2D211F] rounded-lg w-full flex overflow-hidden shadow-lg mb-6 relative">
          <div className="w-[30%] max-w-[280px] p-6 hidden md:block">
            <img src="https://i.scdn.co/image/ab67706c0000bebbfa04351ea7eaf72e2cfc21ec" className="w-full aspect-square shadow-[0_8px_24px_rgba(0,0,0,.5)] object-cover rounded" alt="Hit Songs English" />
          </div>
          <div className="flex flex-col justify-center p-6 md:pl-0 flex-1 relative z-10">
            <p className="text-white font-bold text-sm mb-2 shadow-sm">Playlist</p>
            <h1 className="text-white font-bold text-4xl md:text-5xl lg:text-[64px] leading-tight mb-4 tracking-tighter">
              HIT SONGS ENGLISH |<br />Top Songs | Best of 2026
            </h1>
            <p className="text-[#E5E5E5] text-base mb-6 font-medium">The Biggest English hits right here!</p>
            
            <div className="flex items-center gap-4">
              <button className="bg-spotify text-black font-bold text-[15px] px-8 py-3 rounded-full hover:scale-105 transition-transform">
                Play
              </button>
              <button className="bg-transparent border border-[#727272] hover:border-white text-white font-bold text-[15px] px-8 py-3 rounded-full hover:scale-105 transition-all">
                Follow
              </button>
              <button className="text-[#B3B3B3] hover:text-white transition-colors tracking-widest px-2">
                •••
              </button>
            </div>
            {/* Top Right hide announcements button mock */}
            <div className="absolute top-6 right-6">
              <button className="bg-[#121212]/40 hover:bg-[#121212]/80 text-[#FFF] text-xs font-bold px-4 py-1.5 rounded-full backdrop-blur-sm transition-colors border border-transparent hover:border-white/20">
                 Hide announcements
              </button>
            </div>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 mb-6">
          <button className="bg-white text-black text-[14px] font-bold px-4 py-1.5 rounded-full hover:scale-105 transition-transform">All</button>
          <button className="bg-[#2A2A2A] text-white text-[14px] font-medium px-4 py-1.5 rounded-full hover:bg-[#333] transition-colors">Music</button>
          <button className="bg-[#2A2A2A] text-white text-[14px] font-medium px-4 py-1.5 rounded-full hover:bg-[#333] transition-colors">Podcasts</button>
        </div>
        
        {/* Quick Access Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 lg:gap-4 mb-10">
          {loading 
            ? Array.from({ length: 8 }).map((_, i) => <CardSkeleton key={i} />)
            : topSongs.map(song => (
            <SongCard key={song.id} item={song} />
          ))}
        </div>
      </div>

        {/* Made For Name */}
        <div className="mt-8 mb-4">
           <p className="text-[#b3b3b3] text-[13px] font-medium mb-1">Made For</p>
           <h2 className="text-[28px] font-bold text-white tracking-tight">MILAN</h2>
        </div>

        <Section title="" items={madeForYou} Comp={PlaylistCard} showAll={true} />
        {regionalSongs.length > 0 && <Section title="Top Regional Hits" items={regionalSongs} Comp={PlaylistCard} />}
        <Section title="New Releases" items={newReleases} Comp={PlaylistCard} />
        <Section title="Popular Artists" items={mockArtists.slice(0, 6)} Comp={ArtistCard} />
    </div>
  );
};
