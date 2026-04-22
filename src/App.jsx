import { PlayerProvider } from './context/PlayerContext'
import { ToastProvider } from './context/ToastContext'
import { Sidebar } from './components/layout/Sidebar'
import { Navbar } from './components/layout/Navbar'
import { PlayerBar } from './components/layout/PlayerBar'
import { MobileNav } from './components/layout/MobileNav'
import { Routes, Route } from 'react-router-dom'
import { Home } from './pages/Home'
import { Search } from './pages/Search'
import { Library } from './pages/Library'
import { PlaylistPage } from './pages/PlaylistPage'
import { AlbumPage } from './pages/AlbumPage'
import { ArtistPage } from './pages/ArtistPage'
import { LikedSongs } from './pages/LikedSongs'

function App() {
  return (
    <ToastProvider>
      <PlayerProvider>
        <div className="h-full flex flex-col bg-black overflow-hidden p-0 md:p-2 gap-0 md:gap-2 font-circular">
          <div className="hidden md:block">
            <Navbar />
          </div>
          <div className="flex-1 flex overflow-hidden gap-0 md:gap-2 min-h-0">
            
            <Sidebar />
            
            <main className="flex-1 overflow-y-auto bg-[#121212] relative rounded-none md:rounded-lg scrollbar-hide flex flex-col">
              
              <div className="pb-32 md:pb-8 animate-fade-in flex-1">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/search" element={<Search />} />
                  <Route path="/library" element={<Library />} />
                  <Route path="/playlist/:id" element={<PlaylistPage />} />
                  <Route path="/artist/:id" element={<ArtistPage />} />
                  <Route path="/liked-songs" element={<LikedSongs />} />
                  <Route path="/album/:id" element={<AlbumPage />} />
                  <Route path="*" element={<div className="p-8 text-white"><h1 className="text-2xl font-bold">Not Found</h1></div>} />
                </Routes>
              </div>
            </main>
          </div>
          
          <div className="fixed bottom-16 md:bottom-0 left-0 right-0 z-50">
            <PlayerBar />
          </div>
          <MobileNav />
        </div>
      </PlayerProvider>
    </ToastProvider>
  )
}

export default App
