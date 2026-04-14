import { useState, useEffect, useRef, useCallback } from 'react';

export function useAudio() {
  const audioRef = useRef(new Audio());
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);
  const [currentSong, setCurrentSong] = useState(null);
  const [shuffle, setShuffle] = useState(false);
  const [repeatMode, setRepeatMode] = useState('none'); // none, all, one

  const toggleShuffle = () => setShuffle(prev => !prev);
  const toggleRepeat = () => {
    const modes = ['none', 'all', 'one'];
    const nextIndex = (modes.indexOf(repeatMode) + 1) % modes.length;
    setRepeatMode(modes[nextIndex]);
  };

  useEffect(() => {
    const audio = audioRef.current;

    const setAudioData = () => {
      setDuration(audio.duration);
      setCurrentTime(audio.currentTime);
    };

    const setAudioTime = () => setCurrentTime(audio.currentTime);

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };

    // Listeners
    audio.addEventListener('loadeddata', setAudioData);
    audio.addEventListener('timeupdate', setAudioTime);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('ended', onEnded);

    return () => {
      audio.removeEventListener('loadeddata', setAudioData);
      audio.removeEventListener('timeupdate', setAudioTime);
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('ended', onEnded);
    };
  }, []);

  const play = useCallback((song) => {
    const audio = audioRef.current;
    if (song && song.url !== audio.src) {
      audio.src = song.url;
      setCurrentSong(song);
    }
    audio.play().catch(err => console.error("Playback failed:", err));
  }, []);

  const pause = useCallback(() => {
    audioRef.current.pause();
  }, []);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      audioRef.current.play().catch(err => console.error("Playback failed:", err));
    }
  }, [isPlaying, pause]);

  const seek = useCallback((time) => {
    audioRef.current.currentTime = time;
    setCurrentTime(time);
  }, []);

  const changeVolume = useCallback((val) => {
    const volumeValue = Math.max(0, Math.min(1, val));
    audioRef.current.volume = volumeValue;
    setVolume(volumeValue);
    if (volumeValue > 0) setIsMuted(false);
  }, []);

  const toggleMute = useCallback(() => {
    if (isMuted) {
      audioRef.current.volume = volume || 0.7;
      setIsMuted(false);
    } else {
      audioRef.current.volume = 0;
      setIsMuted(true);
    }
  }, [isMuted, volume]);

  return {
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    currentSong,
    shuffle,
    repeatMode,
    play,
    pause,
    togglePlay,
    seek,
    changeVolume,
    toggleMute,
    toggleShuffle,
    toggleRepeat
  };
}
