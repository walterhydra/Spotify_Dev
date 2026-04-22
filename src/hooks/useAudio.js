import { useState, useEffect, useRef } from 'react';
import { useToast } from '../context/ToastContext';

export const useAudio = () => {
  const audioRef = useRef(new Audio());
  
  // Persisted state
  const [volume, setVolumeState] = useState(() => {
    const saved = localStorage.getItem('spotify-volume');
    return saved ? parseFloat(saved) : 1;
  });
  
  const [likedSongs, setLikedSongs] = useState(() => {
    const saved = localStorage.getItem('spotify-liked');
    return saved ? new Set(JSON.parse(saved)) : new Set();
  });

  // Player state
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isShuffle, setIsShuffle] = useState(false);
  const [repeatMode, setRepeatMode] = useState('off'); // 'off', 'all', 'one'
  const [queue, setQueue] = useState([]);
  const [queueIndex, setQueueIndex] = useState(-1);

  // Initialize audio element events
  useEffect(() => {
    const audio = audioRef.current;
    
    // Set initial volume
    audio.volume = volume;

    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onLoadedMetadata = () => setDuration(audio.duration);
    const onEnded = () => handleTrackEnd();
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);

    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
    };
  }, []);

  // Sync volume to localStorage and audio element
  useEffect(() => {
    audioRef.current.volume = isMuted ? 0 : volume;
    localStorage.setItem('spotify-volume', volume.toString());
  }, [volume, isMuted]);

  // Sync liked songs to localStorage
  useEffect(() => {
    localStorage.setItem('spotify-liked', JSON.stringify(Array.from(likedSongs)));
  }, [likedSongs]);

  // Handle track ending logic
  const handleTrackEnd = () => {
    // We need to use refs or functional updates to get latest state in event listeners
    // but here we can just call next() and let it handle repeat logic
    // Actually, since this is bound on mount, it captures initial state!
    // We need a ref for the latest state to use in event listeners.
  };

  // Wait, the above event listeners capture stale state. Let's fix handleTrackEnd logic.
  const stateRef = useRef({ isShuffle, repeatMode, queue, queueIndex });
  useEffect(() => {
    stateRef.current = { isShuffle, repeatMode, queue, queueIndex };
  }, [isShuffle, repeatMode, queue, queueIndex]);

  useEffect(() => {
    const audio = audioRef.current;
    const onEnded = () => {
      const state = stateRef.current;
      if (state.repeatMode === 'one') {
        audio.currentTime = 0;
        audio.play();
      } else {
        // We need to call a next function
        nextRef.current();
      }
    };
    audio.addEventListener('ended', onEnded);
    return () => audio.removeEventListener('ended', onEnded);
  }, []);

  const play = async (track, newQueue = null, newIndex = -1) => {
    if (newQueue) {
      setQueue(newQueue);
      setQueueIndex(newIndex);
    }
    
    if (track) {
      setCurrentTrack(track);
      
      // Save to recently played
      const recent = JSON.parse(localStorage.getItem('spotify-recent') || '[]');
      const filtered = recent.filter(t => t.id !== track.id);
      const newRecent = [track, ...filtered].slice(0, 20);
      localStorage.setItem('spotify-recent', JSON.stringify(newRecent));

      audioRef.current.src = track.audioUrl || track.previewUrl || 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (err) {
        console.error("Playback failed", err);
      }
    }
  };

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else if (currentTrack) {
      audioRef.current.play();
    }
  };

  const next = () => {
    const state = stateRef.current;
    if (state.queue.length === 0) return;
    
    let nextIdx = state.queueIndex + 1;
    
    if (state.isShuffle) {
      nextIdx = Math.floor(Math.random() * state.queue.length);
    } else if (nextIdx >= state.queue.length) {
      if (state.repeatMode === 'all') {
        nextIdx = 0;
      } else {
        // Stop playing
        setIsPlaying(false);
        return;
      }
    }
    
    setQueueIndex(nextIdx);
    play(state.queue[nextIdx]);
  };
  
  const nextRef = useRef(next);
  useEffect(() => { nextRef.current = next; }, [queue, queueIndex, isShuffle, repeatMode]);

  const previous = () => {
    if (audioRef.current.currentTime > 3) {
      audioRef.current.currentTime = 0;
      return;
    }
    
    if (queue.length === 0) return;
    
    let prevIdx = queueIndex - 1;
    if (prevIdx < 0) {
      if (repeatMode === 'all') {
        prevIdx = queue.length - 1;
      } else {
        prevIdx = 0;
      }
    }
    
    setQueueIndex(prevIdx);
    play(queue[prevIdx]);
  };

  const seek = (time) => {
    audioRef.current.currentTime = time;
    setCurrentTime(time);
  };

  const setVolume = (vol) => {
    setVolumeState(vol);
    if (isMuted && vol > 0) setIsMuted(false);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const toggleShuffle = () => setIsShuffle(!isShuffle);

  const cycleRepeat = () => {
    const modes = ['off', 'all', 'one'];
    const nextIdx = (modes.indexOf(repeatMode) + 1) % modes.length;
    setRepeatMode(modes[nextIdx]);
  };

  const { addToast } = useToast();

  const toggleLike = (trackId) => {
    const newLiked = new Set(likedSongs);
    if (newLiked.has(trackId)) {
      newLiked.delete(trackId);
      addToast('Removed from Liked Songs');
    } else {
      newLiked.add(trackId);
      addToast('Added to Liked Songs');
    }
    setLikedSongs(newLiked);
  };

  const addToQueue = (tracks) => {
    const newTracks = Array.isArray(tracks) ? tracks : [tracks];
    setQueue(prev => [...prev, ...newTracks]);
  };

  const playPlaylist = (playlist, startIndex = 0) => {
    if (!playlist || !playlist.songs || playlist.songs.length === 0) return;
    play(playlist.songs[startIndex], playlist.songs, startIndex);
  };

  return {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    isShuffle,
    repeatMode,
    queue,
    queueIndex,
    likedSongs,
    play,
    togglePlay,
    next,
    previous,
    seek,
    setVolume,
    toggleMute,
    toggleShuffle,
    cycleRepeat,
    toggleLike,
    addToQueue,
    playPlaylist
  };
};
