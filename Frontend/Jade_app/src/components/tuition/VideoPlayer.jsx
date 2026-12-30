import { useState, useRef } from 'react';
import styles from './VideoPlayer.module.css';

const VideoPlayer = ({ video, playlist = [], onVideoChange }) => {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [muted, setMuted] = useState(false);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (playing) videoRef.current.pause();
    else videoRef.current.play();
    setPlaying((p) => !p);
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const pct = (videoRef.current.currentTime / videoRef.current.duration) * 100;
    setProgress(pct || 0);
    setCurrentTime(videoRef.current.currentTime);
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) setDuration(videoRef.current.duration);
  };

  const handleSeek = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = (e.clientX - rect.left) / rect.width;
    if (videoRef.current) {
      videoRef.current.currentTime = pct * videoRef.current.duration;
    }
  };

  const handleVolume = (e) => {
    const v = parseFloat(e.target.value);
    setVolume(v);
    if (videoRef.current) videoRef.current.volume = v;
  };

  const toggleMute = () => {
    setMuted((m) => {
      if (videoRef.current) videoRef.current.muted = !m;
      return !m;
    });
  };

  const formatTime = (s) => {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60).toString().padStart(2, '0');
    return `${m}:${sec}`;
  };

  const toggleFullscreen = () => {
    if (videoRef.current?.requestFullscreen) videoRef.current.requestFullscreen();
  };

  if (!video) return (
    <div className={styles.empty}>
      <span>🎬</span>
      <p>Select a video to start watching</p>
    </div>
  );

  return (
    <div className={styles.wrapper}>
      {/* Video */}
      <div className={styles.videoContainer} onClick={togglePlay}>
        <video
          ref={videoRef}
          src={video.url}
          className={styles.video}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onEnded={() => setPlaying(false)}
          poster={video.thumbnail}
        />
        {!playing && (
          <div className={styles.playOverlay}>
            <button className={styles.bigPlayBtn} onClick={(e) => { e.stopPropagation(); togglePlay(); }}>▶</button>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className={styles.controls}>
        {/* Progress Bar */}
        <div className={styles.progressBar} onClick={handleSeek}>
          <div className={styles.progressFill} style={{ width: `${progress}%` }} />
          <div className={styles.progressThumb} style={{ left: `${progress}%` }} />
        </div>

        <div className={styles.controlRow}>
          <div className={styles.leftControls}>
            <button className={styles.controlBtn} onClick={togglePlay}>
              {playing ? '⏸' : '▶'}
            </button>
            <button className={styles.controlBtn} onClick={toggleMute}>
              {muted ? '🔇' : '🔊'}
            </button>
            <input
              type="range" min="0" max="1" step="0.05"
              value={muted ? 0 : volume}
              onChange={handleVolume}
              className={styles.volumeSlider}
            />
            <span className={styles.time}>{formatTime(currentTime)} / {formatTime(duration)}</span>
          </div>

          <div className={styles.rightControls}>
            <span className={styles.videoTitle}>{video.title}</span>
            <button className={styles.controlBtn} onClick={toggleFullscreen}>⛶</button>
          </div>
        </div>
      </div>

      {/* Playlist */}
      {playlist.length > 1 && (
        <div className={styles.playlist}>
          {playlist.map((v, i) => (
            <button
              key={v._id || i}
              className={`${styles.playlistItem} ${v._id === video._id ? styles.playlistActive : ''}`}
              onClick={() => onVideoChange?.(v)}
            >
              <span className={styles.playlistNum}>{i + 1}</span>
              <span className={styles.playlistTitle}>{v.title}</span>
              <span className={styles.playlistDuration}>{v.duration}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default VideoPlayer;
