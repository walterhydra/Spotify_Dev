const API_BASE_URL = 'https://jiosaavn-api-privatecvc2.vercel.app';

export const fetchSongs = async (query) => {
  try {
    const response = await fetch(`${API_BASE_URL}/search/songs?query=${encodeURIComponent(query)}&limit=15`);
    if (!response.ok) throw new Error('Failed to fetch songs');
    const data = await response.json();
    
    if (data.status === 'SUCCESS' && data.data && data.data.results) {
      return data.data.results.map(song => formatSong(song));
    }
    return [];
  } catch (error) {
    console.error('Error fetching songs:', error);
    return [];
  }
};

const formatSong = (song) => {
  // Find the best quality audio URL (usually 320kbps is last or 160kbps)
  const downloadUrl = song.downloadUrl && song.downloadUrl.length > 0 
    ? song.downloadUrl[song.downloadUrl.length - 1].link 
    : '';

  // Find best quality image (usually 500x500 is last)
  const coverUrl = song.image && song.image.length > 0 
    ? song.image[song.image.length - 1].link 
    : 'https://placehold.co/300x300/121212/FFFFFF?text=No+Cover';

  return {
    id: song.id,
    title: song.name,
    artist: song.primaryArtists || 'Unknown Artist',
    album: song.album ? song.album.name : 'Unknown Album',
    duration: parseInt(song.duration) || 180,
    coverUrl: coverUrl,
    audioUrl: downloadUrl,
    plays: Math.floor(Math.random() * 5000000) + 100000,
    addedAt: new Date().toISOString().split('T')[0],
    type: 'Song'
  };
};
