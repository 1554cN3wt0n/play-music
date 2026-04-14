import React, { useState, useEffect, useMemo } from 'react';
import { Sidebar } from './components/Sidebar';
import { Player } from './components/Player';
import { SongList } from './components/SongList';
import { FilePicker } from './components/FilePicker';
import { MobileNav } from './components/MobileNav';
import { HomeView } from './components/HomeView';
import { SearchView } from './components/SearchView';
import { useAudio } from './hooks/useAudio';
import { parseMusicMetadata } from './utils/metadata';
import { Plus } from 'lucide-react';

function App() {
  const [songs, setSongs] = useState([]);
  const [playlists, setPlaylists] = useState(() => {
    const saved = localStorage.getItem('pm-playlists');
    return saved ? JSON.parse(saved) : [];
  });
  const [likes, setLikes] = useState(() => {
    const saved = localStorage.getItem('pm-likes');
    return saved ? JSON.parse(saved) : [];
  });
  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem('pm-history');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [currentView, setCurrentView] = useState('home'); // home, search, library, liked, playlist:id
  const [showPicker, setShowPicker] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const audio = useAudio();

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('pm-playlists', JSON.stringify(playlists));
  }, [playlists]);

  useEffect(() => {
    localStorage.setItem('pm-likes', JSON.stringify(likes));
  }, [likes]);

  useEffect(() => {
    localStorage.setItem('pm-history', JSON.stringify(history));
  }, [history]);

  const handleFilesSelected = async (files) => {
    setIsLoading(true);
    setShowPicker(false);
    
    const newSongs = [];
    for (const file of files) {
      if (file.type.startsWith('audio/')) {
        const metadata = await parseMusicMetadata(file);
        newSongs.push(metadata);
      }
    }
    
    setSongs(prev => [...prev, ...newSongs]);
    setIsLoading(false);
  };

  const playSong = (song) => {
    audio.play(song);
    // Add to history
    setHistory(prev => [song.id, ...prev.filter(id => id !== song.id)].slice(0, 20));
  };

  const toggleLike = (songId) => {
    setLikes(prev => 
      prev.includes(songId) 
        ? prev.filter(id => id !== songId) 
        : [...prev, songId]
    );
  };

  const createPlaylist = () => {
    const name = prompt('Playlist Name:');
    if (name) {
      const newPlaylist = {
        id: crypto.randomUUID(),
        name,
        songIds: []
      };
      setPlaylists(prev => [...prev, newPlaylist]);
      setCurrentView(`playlist:${newPlaylist.id}`);
    }
  };

  const addToPlaylist = (playlistId, songId) => {
    setPlaylists(prev => prev.map(p => 
      p.id === playlistId 
        ? { ...p, songIds: [...new Set([...p.songIds, songId])] }
        : p
    ));
  };

  const recentSongs = useMemo(() => {
    return history.map(id => songs.find(s => s.id === id)).filter(Boolean);
  }, [history, songs]);

  const likedSongs = useMemo(() => {
    return songs.filter(s => likes.includes(s.id));
  }, [likes, songs]);

  const currentPlaylist = useMemo(() => {
    if (currentView.startsWith('playlist:')) {
      const id = currentView.split(':')[1];
      const p = playlists.find(pl => pl.id === id);
      if (p) {
        return {
          ...p,
          songs: p.songIds.map(sid => songs.find(s => s.id === sid)).filter(Boolean)
        };
      }
    }
    return null;
  }, [currentView, playlists, songs]);

  const currentQueue = useMemo(() => {
    if (currentView === 'library') return songs;
    if (currentView === 'liked') return likedSongs;
    if (currentView.startsWith('playlist:')) return currentPlaylist?.songs || [];
    if (currentView === 'search') return songs;
    return songs;
  }, [currentView, songs, likedSongs, currentPlaylist]);

  const onNext = () => {
    if (!currentQueue.length || !audio.currentSong) return;
    const currentIndex = currentQueue.findIndex(s => s.id === audio.currentSong.id);
    
    let nextIndex;
    if (audio.shuffle) {
      nextIndex = Math.floor(Math.random() * currentQueue.length);
    } else {
      nextIndex = (currentIndex + 1) % currentQueue.length;
    }
    
    playSong(currentQueue[nextIndex]);
  };

  const onPrev = () => {
    if (!currentQueue.length || !audio.currentSong) return;
    const currentIndex = currentQueue.findIndex(s => s.id === audio.currentSong.id);
    
    let prevIndex;
    if (audio.shuffle) {
      prevIndex = Math.floor(Math.random() * currentQueue.length);
    } else {
      prevIndex = (currentIndex - 1 + currentQueue.length) % currentQueue.length;
    }
    
    playSong(currentQueue[prevIndex]);
  };

  // Handle auto-next when song ends
  useEffect(() => {
    if (audio.isPlaying === false && audio.currentTime === 0 && audio.currentSong) {
      if (audio.repeatMode === 'one') {
        audio.play(audio.currentSong);
      } else if (audio.repeatMode === 'all' || !audio.shuffle) {
        onNext();
      }
    }
  }, [audio.isPlaying, audio.currentTime]);

  const renderView = () => {
    if (isLoading) return (
      <div className="empty-state">
        <p className="animate-pulse">Building your music universe...</p>
      </div>
    );

    switch (currentView) {
      case 'home':
        return <HomeView recentSongs={recentSongs} onPlaySong={playSong} />;
      case 'search':
        return (
          <SearchView 
            songs={songs} 
            onPlaySong={playSong} 
            currentSong={audio.currentSong} 
            isPlaying={audio.isPlaying} 
          />
        );
      case 'library':
        return (
          <SongList 
            songs={songs} 
            currentSong={audio.currentSong} 
            onPlay={playSong}
            isPlaying={audio.isPlaying}
            likes={likes}
            onToggleLike={toggleLike}
            playlists={playlists}
            onAddToPlaylist={addToPlaylist}
          />
        );
      case 'liked':
        return (
          <>
            <h1 className="text-4xl font-black mb-8">Liked Songs</h1>
            <SongList 
              songs={likedSongs} 
              currentSong={audio.currentSong} 
              onPlay={playSong}
              isPlaying={audio.isPlaying}
              likes={likes}
              onToggleLike={toggleLike}
              playlists={playlists}
              onAddToPlaylist={addToPlaylist}
            />
          </>
        );
      default:
        if (currentPlaylist) {
          return (
            <>
              <h1 className="text-4xl font-black mb-8">{currentPlaylist.name}</h1>
              <SongList 
                songs={currentPlaylist.songs} 
                currentSong={audio.currentSong} 
                onPlay={playSong}
                isPlaying={audio.isPlaying}
                likes={likes}
                onToggleLike={toggleLike}
                playlists={playlists}
                onAddToPlaylist={addToPlaylist}
              />
            </>
          );
        }
        return null;
    }
  };

  return (
    <>
      <Sidebar 
        currentView={currentView} 
        setCurrentView={setCurrentView} 
        playlists={playlists}
        onCreatePlaylist={createPlaylist}
      />
      
      <main className="main-content scrollbar-custom">
        <header className="app-header">
          <div className="header-nav-placeholder" />
          <button 
            className="add-music-btn" 
            onClick={() => setShowPicker(true)}
          >
            <Plus size={18} />
            <span>Add Music</span>
          </button>
        </header>

        {renderView()}

        {showPicker && !isLoading && (
          <FilePicker 
            onFilesSelected={handleFilesSelected} 
            onClose={() => setShowPicker(false)} 
          />
        )}
      </main>

      <Player audio={audio} onNext={onNext} onPrev={onPrev} />
      <MobileNav currentView={currentView} setCurrentView={setCurrentView} />
    </>
  );
}

export default App;
