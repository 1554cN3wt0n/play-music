import React from 'react';
import { Play } from 'lucide-react';

export function HomeView({ recentSongs, onPlaySong }) {
  return (
    <div className="home-view fade-in">
      <section className="hero-section">
        <div className="hero-content">
          <h1>Welcome Back</h1>
          <p>Check out your recently played tracks or start a new session.</p>
          <button className="picker-btn primary" onClick={() => onPlaySong(recentSongs[0])} disabled={!recentSongs.length}>
            <Play size={20} fill="black" />
            <span>Shuffle All</span>
          </button>
        </div>
      </section>

      {recentSongs.length > 0 && (
        <section className="recent-section mt-12">
          <h2 className="text-2xl font-bold mb-6">Recently Played</h2>
          <div className="recent-grid">
            {recentSongs.slice(0, 6).map(song => (
              <div key={song.id} className="recent-card group" onClick={() => onPlaySong(song)}>
                <div className="card-art-wrapper">
                  {song.picture ? <img src={song.picture} alt="" /> : <div className="art-placeholder" />}
                  <div className="card-play-btn">
                    <Play size={24} fill="black" />
                  </div>
                </div>
                <div className="card-info">
                  <div className="card-title text-ellipsis">{song.title}</div>
                  <div className="card-artist text-ellipsis">{song.artist}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
