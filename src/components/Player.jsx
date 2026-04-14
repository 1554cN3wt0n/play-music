import React from 'react';
import { 
  Play, Pause, SkipBack, SkipForward, Repeat, Shuffle, 
  Volume2, VolumeX, ListMusic, MonitorSpeaker 
} from 'lucide-react';

export function Player({ audio, onNext, onPrev }) {
  const {
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    currentSong,
    shuffle,
    repeatMode,
    togglePlay,
    seek,
    changeVolume,
    toggleMute,
    toggleShuffle,
    toggleRepeat
  } = audio;

  const formatTime = (time) => {
    if (isNaN(time)) return '0:00';
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = duration ? (currentTime / duration) * 100 : 0;

  return (
    <footer className="player-bar" style={{ gridArea: 'player' }}>
      {/* Song Info */}
      <div className="player-song-info">
        <div className="song-art">
          {currentSong?.picture ? (
            <img src={currentSong.picture} alt="Album Art" />
          ) : (
            <div className="art-placeholder" />
          )}
        </div>
        <div className="song-details">
          <div className="song-title text-ellipsis">{currentSong?.title || 'No Song Selected'}</div>
          <div className="song-artist text-ellipsis">{currentSong?.artist || 'Select a file to play'}</div>
        </div>
      </div>

      {/* Controls */}
      <div className="player-controls">
        <div className="control-buttons">
          <button 
            className={`icon-btn secondary ${shuffle ? 'active-green' : ''}`}
            onClick={toggleShuffle}
          >
            <Shuffle size={16} />
          </button>
          <button className="icon-btn secondary" onClick={onPrev}><SkipBack size={20} fill="currentColor" /></button>
          <button className="play-btn" onClick={togglePlay}>
            {isPlaying ? <Pause size={24} fill="black" /> : <Play size={24} className="play-icon-offset" fill="black" />}
          </button>
          <button className="icon-btn secondary" onClick={onNext}><SkipForward size={20} fill="currentColor" /></button>
          <button 
            className={`icon-btn secondary ${repeatMode !== 'none' ? 'active-green' : ''}`}
            onClick={toggleRepeat}
          >
            {repeatMode === 'one' ? <Repeat size={16} className="repeat-one-icon" /> : <Repeat size={16} />}
            {repeatMode === 'one' && <span className="repeat-indicator">1</span>}
          </button>
        </div>
        <div className="progress-container">
          <span className="time-text">{formatTime(currentTime)}</span>
          <div className="progress-bar-wrap" onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const pos = (e.clientX - rect.left) / rect.width;
            seek(pos * duration);
          }}>
            <div className="progress-bar-bg">
              <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
            </div>
          </div>
          <span className="time-text">{formatTime(duration)}</span>
        </div>
      </div>

      {/* Extra volume controls */}
      <div className="player-extra">
        <button className="icon-btn secondary mini"><ListMusic size={16} /></button>
        <button className="icon-btn secondary mini"><MonitorSpeaker size={16} /></button>
        <div className="volume-control">
          <button onClick={toggleMute} className="icon-btn secondary mini">
            {isMuted || volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
          <div className="volume-bar-wrap" onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const pos = (e.clientX - rect.left) / rect.width;
            changeVolume(pos);
          }}>
            <div className="volume-bar-bg">
              <div className="volume-bar-fill" style={{ width: `${(isMuted ? 0 : volume) * 100}%` }} />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
