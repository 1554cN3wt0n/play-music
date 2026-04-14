import React from 'react';
import { Play, Clock, Heart, MoreHorizontal, Plus } from 'lucide-react';

export function SongList({ 
  songs, 
  currentSong, 
  onPlay, 
  isPlaying, 
  likes = [], 
  onToggleLike,
  playlists = [],
  onAddToPlaylist
}) {
  const formatDuration = (seconds) => {
    if (!seconds) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="song-list-container scrollbar-custom">
      <table className="song-table">
        <thead>
          <tr>
            <th className="th-index">#</th>
            <th className="th-title">Title</th>
            <th className="th-album">Album</th>
            <th className="th-duration"><Clock size={16} /></th>
            <th className="th-actions"></th>
          </tr>
        </thead>
        <tbody>
          {songs.map((song, index) => {
            const isSelected = currentSong?.id === song.id;
            const isLiked = likes.includes(song.id);
            return (
              <tr 
                key={song.id} 
                className={`song-row ${isSelected ? 'active' : ''}`}
                onClick={() => onPlay(song)}
              >
                <td className="td-index">
                  {isSelected && isPlaying ? (
                    <div className="playing-bars">
                      <div className="bar" />
                      <div className="bar" />
                      <div className="bar" />
                    </div>
                  ) : (
                    <span className="index-num">{index + 1}</span>
                  )}
                  <Play size={14} className="play-icon" />
                </td>
                <td className="td-title">
                  <div className="title-cell">
                    {song.picture ? (
                      <img src={song.picture} alt="" className="table-art" />
                    ) : (
                      <div className="table-art art-placeholder" />
                    )}
                    <div className="title-info">
                      <div className={`song-name ${isSelected ? 'text-green' : ''}`}>
                        {song.title}
                      </div>
                      <div className="song-artist-sub">{song.artist}</div>
                    </div>
                  </div>
                </td>
                <td className="td-album">{song.album}</td>
                <td className="td-duration">
                  <div className="flex items-center justify-end gap-4">
                    <button 
                      className={`like-btn ${isLiked ? 'liked' : ''}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleLike(song.id);
                      }}
                    >
                      <Heart size={16} fill={isLiked ? '#1db954' : 'none'} color={isLiked ? '#1db954' : 'currentColor'} />
                    </button>
                    {formatDuration(song.duration)}
                  </div>
                </td>
                <td className="td-actions">
                  <div className="dropdown">
                    <button className="icon-btn secondary group relative">
                      <MoreHorizontal size={16} />
                      <div className="dropdown-menu">
                        <div className="dropdown-header">Add to Playlist</div>
                        {playlists.map(p => (
                          <div 
                            key={p.id} 
                            className="dropdown-item"
                            onClick={(e) => {
                              e.stopPropagation();
                              onAddToPlaylist(p.id, song.id);
                            }}
                          >
                            <Plus size={14} />
                            <span>{p.name}</span>
                          </div>
                        ))}
                        {playlists.length === 0 && <div className="dropdown-item text-xs italic">No playlists created</div>}
                      </div>
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {songs.length === 0 && (
        <div className="empty-state">
          <p>This collection is empty. Load some music!</p>
        </div>
      )}
    </div>
  );
}
