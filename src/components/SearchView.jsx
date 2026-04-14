import React, { useState } from 'react';
import { Search, X } from 'lucide-react';
import { SongList } from './SongList';

export function SearchView({ songs, onPlaySong, currentSong, isPlaying }) {
  const [query, setQuery] = useState('');

  const filteredSongs = songs.filter(song => 
    song.title.toLowerCase().includes(query.toLowerCase()) ||
    song.artist.toLowerCase().includes(query.toLowerCase()) ||
    song.album.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="search-view fade-in">
      <div className="search-bar-container">
        <div className="search-input-wrapper">
          <Search size={24} className="search-icon" />
          <input 
            type="text" 
            placeholder="What do you want to listen to?" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
          {query && <X size={20} className="clear-icon" onClick={() => setQuery('')} />}
        </div>
      </div>

      <div className="search-results mt-8">
        {query ? (
          <>
            <h2 className="text-2xl font-bold mb-4">Search Results</h2>
            <SongList 
              songs={filteredSongs} 
              onPlay={onPlaySong} 
              currentSong={currentSong} 
              isPlaying={isPlaying} 
            />
          </>
        ) : (
          <div className="search-placeholder">
            <Search size={64} style={{ opacity: 0.1, marginBottom: '24px' }} />
            <p>Search for tracks, artists, or albums in your local library.</p>
          </div>
        )}
      </div>
    </div>
  );
}
