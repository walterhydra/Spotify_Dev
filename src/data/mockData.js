const AUDIO_SAMPLES = [
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3'
];

export const songs = Array.from({ length: 30 }, (_, i) => ({
  id: `song-${i + 1}`,
  title: `Track ${i + 1} - ${['The Journey', 'Midnight Vibes', 'Neon Lights', 'Summer Breeze', 'Ocean Waves', 'City Lights', 'Desert Sand', 'Mountain Peak'][i % 8]}`,
  artist: `Artist ${(i % 8) + 1}`,
  album: `Album ${(i % 6) + 1}`,
  duration: 180 + (i * 10) % 60, // 3:00 to 4:00 approx
  coverUrl: `https://picsum.photos/seed/song${i}/300/300`,
  audioUrl: AUDIO_SAMPLES[i % AUDIO_SAMPLES.length],
  plays: 1000000 + (i * 50000),
  addedAt: '2023-10-01'
}));

export const playlists = Array.from({ length: 10 }, (_, i) => ({
  id: `playlist-${i + 1}`,
  name: `Featured Playlist ${i + 1}`,
  description: 'A curated collection of the best tracks handpicked for you. Featuring exclusive new releases.',
  coverUrl: `https://picsum.photos/seed/playlist${i}/300/300`,
  songs: songs.slice(i * 2, i * 2 + 10),
  createdBy: 'Spotify',
  totalDuration: 1800 + i * 100,
  type: 'Playlist'
}));

export const artists = Array.from({ length: 8 }, (_, i) => ({
  id: `artist-${i + 1}`,
  name: `Artist ${i + 1}`,
  bio: 'A rising star in the global music scene, blending traditional roots with modern synths to create a completely unique sonic landscape.',
  coverUrl: `https://picsum.photos/seed/artist${i}/300/300`,
  followers: 5000000 + (i * 100000),
  monthlyListeners: 12000000 + (i * 200000),
  topSongs: songs.filter((s, idx) => idx % 8 === i).slice(0, 5),
  albums: [], // Will populate below
  type: 'Artist'
}));

export const albums = Array.from({ length: 6 }, (_, i) => ({
  id: `album-${i + 1}`,
  title: `Album ${i + 1}`,
  artist: artists[i % artists.length].name,
  year: 2020 + (i % 4),
  coverUrl: `https://picsum.photos/seed/album${i}/300/300`,
  songs: songs.slice(i * 5, i * 5 + 5),
  type: 'Album'
}));

// Populate artist albums
artists.forEach((artist, i) => {
  artist.albums = albums.filter(a => a.artist === artist.name);
});

export const genres = [
  { id: 'pop', name: 'Pop', color: 'bg-gradient-to-br from-pink-500 to-purple-500', image: 'https://picsum.photos/seed/pop/150/150' },
  { id: 'hiphop', name: 'Hip-Hop', color: 'bg-gradient-to-br from-orange-500 to-red-500', image: 'https://picsum.photos/seed/hiphop/150/150' },
  { id: 'rock', name: 'Rock', color: 'bg-gradient-to-br from-red-600 to-red-900', image: 'https://picsum.photos/seed/rock/150/150' },
  { id: 'jazz', name: 'Jazz', color: 'bg-gradient-to-br from-blue-500 to-blue-800', image: 'https://picsum.photos/seed/jazz/150/150' },
  { id: 'electronic', name: 'Electronic', color: 'bg-gradient-to-br from-green-400 to-emerald-700', image: 'https://picsum.photos/seed/electronic/150/150' },
  { id: 'classical', name: 'Classical', color: 'bg-gradient-to-br from-amber-100 to-amber-700', image: 'https://picsum.photos/seed/classical/150/150' },
  { id: 'rb', name: 'R&B', color: 'bg-gradient-to-br from-purple-800 to-fuchsia-900', image: 'https://picsum.photos/seed/rb/150/150' },
  { id: 'latin', name: 'Latin', color: 'bg-gradient-to-br from-yellow-400 to-orange-600', image: 'https://picsum.photos/seed/latin/150/150' },
];

export const userLibrary = {
  playlists: playlists.slice(0, 4),
  likedSongs: songs.slice(0, 5)
};

export const featuredPlaylists = playlists.slice(0, 4);
export const madeForYou = playlists.slice(4, 8);
export const newReleases = albums.slice(0, 4);
export const recentlyPlayed = songs.slice(10, 16);
