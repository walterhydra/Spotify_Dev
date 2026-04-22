import { createContext } from 'react';
import { useAudio } from '../hooks/useAudio';

export const PlayerContext = createContext();

export const PlayerProvider = ({ children }) => {
  const audioState = useAudio();

  return (
    <PlayerContext.Provider value={audioState}>
      {children}
    </PlayerContext.Provider>
  );
};
