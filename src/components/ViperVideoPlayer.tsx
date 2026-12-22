import { useEffect, useRef, useState } from 'react';
import { Maximize2, Minimize2, Pause, Play, Volume1, Volume2, VolumeX } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

interface SpringSliderProps {
  value: number;
  onChange: (nextValue: number) => void;
  ariaLabel: string;
  className?: string;
}

function SpringSlider({ value, onChange, ariaLabel, className = '' }: SpringSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = (clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    onChange(Math.min(Math.max(pct, 0), 100));
  };

  return (
    <div
      ref={trackRef}
      role="slider"
      tabIndex={0}
      aria-label={ariaLabel}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(value)}
      className={`vvp-slider${className ? ` ${className}` : ''}`}
      onPointerDown={(event) => {
        event.stopPropagation();
        event.currentTarget.setPointerCapture(event.pointerId);
        updateFromClientX(event.clientX);
      }}
      onPointerMove={(event) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
          updateFromClientX(event.clientX);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') {
          event.preventDefault();
          onChange(Math.min(100, value + 5));
        } else if (event.key === 'ArrowLeft') {
          event.preventDefault();
          onChange(Math.max(0, value - 5));
        }
      }}
    >
      <motion.div
        className="vvp-slider-fill"
        animate={{ width: `${Math.min(100, Math.max(0, value))}%` }}
        transition={{ type: 'spring', stiffness: 320, damping: 32 }}
      />
    </div>
  );
}

export interface ViperVideoPlayerProps {
  src: string;
  poster?: string;
  title?: string;
  autoPlay?: boolean;
  loop?: boolean;
  aspect?: 'horizontal' | 'vertical';
  className?: string;
}

const PLAYBACK_SPEEDS = [0.5, 1, 1.5, 2] as const;

/**
 * Adaptação de `@chetanverma16/video-player` para o ecossistema Viper:
 * barra flutuante em vidro escuro com blur, spring scrubber, controle de volume,
 * seletor de velocidade (0.5x a 2x para análise de corte frame a frame) e fullscreen.
 */
export function ViperVideoPlayer({
  src,
  poster,
  title = 'Vídeo do portfólio',
  autoPlay = false,
  loop = true,
  aspect = 'horizontal',
  className = '',
}: ViperVideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const isDirectVideo = /\.(mp4|webm|ogg)(\?.*)?$/i.test(src);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !isDirectVideo) return;

    setProgress(0);
    setCurrentTime(0);
    setPlaybackSpeed(1);
    video.playbackRate = 1;

    if (autoPlay) {
      const p = video.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => setIsPlaying(false));
      } else {
        setIsPlaying(true);
      }
    } else {
      video.pause();
      setIsPlaying(false);
    }
  }, [src, autoPlay, isDirectVideo]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      const p = video.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {});
      }
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const handleVolumeChange = (pct: number) => {
    const video = videoRef.current;
    if (!video) return;
    const nextVol = Math.min(1, Math.max(0, pct / 100));
    video.volume = nextVol;
    video.muted = nextVol === 0;
    setVolume(nextVol);
    setIsMuted(nextVol === 0);
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && volume === 0) {
      video.volume = 1;
      setVolume(1);
    }
  };

  const handleSeek = (pct: number) => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration) || video.duration <= 0) return;
    const nextTime = (pct / 100) * video.duration;
    video.currentTime = nextTime;
    setCurrentTime(nextTime);
    setProgress(pct);
  };

  const handleSpeed = (speed: number) => {
    const video = videoRef.current;
    if (!video) return;
    video.playbackRate = speed;
    setPlaybackSpeed(speed);
  };

  const toggleFullscreen = () => {
    const el = containerRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  if (!isDirectVideo && /^https?:\/\//i.test(src)) {
    return (
      <div
        className={`vvp-root${aspect === 'vertical' ? ' vvp-root--vertical' : ''}${className ? ` ${className}` : ''}`}
      >
        <iframe
          src={src}
          title={title}
          className="vvp-embed"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  const showControls = isHovered || isFocused || !isPlaying;

  return (
    <motion.div
      ref={containerRef}
      className={`vvp-root${aspect === 'vertical' ? ' vvp-root--vertical' : ''}${className ? ` ${className}` : ''}`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={(e) => {
        if (!containerRef.current?.contains(e.relatedTarget as Node | null)) {
          setIsFocused(false);
        }
      }}
    >
      <video
        ref={videoRef}
        className="vvp-video"
        src={src}
        poster={poster}
        loop={loop}
        playsInline
        onClick={togglePlay}
        onLoadedMetadata={() => {
          if (videoRef.current) {
            setDuration(videoRef.current.duration || 0);
          }
        }}
        onTimeUpdate={() => {
          const video = videoRef.current;
          if (!video) return;
          const dur = video.duration || 0;
          const pct = dur > 0 ? (video.currentTime / dur) * 100 : 0;
          setProgress(Number.isFinite(pct) ? pct : 0);
          setCurrentTime(video.currentTime);
          setDuration(dur);
        }}
        onPlay={() => {
          setIsPlaying(true);
          document.querySelectorAll<HTMLVideoElement>('video.vvp-video').forEach((other) => {
            if (other !== videoRef.current && !other.paused) {
              other.pause();
            }
          });
        }}
        onPause={() => setIsPlaying(false)}
        aria-label={title}
      />

      {/* Botão central discreto quando pausado */}
      <AnimatePresence>
        {!isPlaying && (
          <motion.button
            type="button"
            className="vvp-center-play"
            onClick={togglePlay}
            aria-label={`Reproduzir ${title}`}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <Play size={24} fill="currentColor" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Barra flutuante estilo @chetanverma16/video-player */}
      <AnimatePresence>
        {showControls && (
          <motion.div
            className="vvp-dock"
            initial={{ y: 18, opacity: 0, filter: 'blur(8px)' }}
            animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
            exit={{ y: 16, opacity: 0, filter: 'blur(6px)' }}
            transition={{ type: 'spring', duration: 0.45, bounce: 0.14 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="vvp-timeline-row">
              <span className="vvp-time">{formatTime(currentTime)}</span>
              <SpringSlider
                value={progress}
                onChange={handleSeek}
                ariaLabel="Progresso do vídeo"
                className="vvp-progress-slider"
              />
              <span className="vvp-time">{formatTime(duration)}</span>
            </div>

            <div className="vvp-controls-row">
              <div className="vvp-controls-left">
                <button
                  type="button"
                  className="vvp-icon-btn"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pausar' : 'Reproduzir'}
                >
                  {isPlaying ? <Pause size={17} /> : <Play size={17} fill="currentColor" />}
                </button>

                <div className="vvp-volume-group">
                  <button
                    type="button"
                    className="vvp-icon-btn"
                    onClick={toggleMute}
                    aria-label={isMuted ? 'Ativar som' : 'Silenciar'}
                  >
                    {isMuted || volume === 0 ? (
                      <VolumeX size={17} />
                    ) : volume > 0.5 ? (
                      <Volume2 size={17} />
                    ) : (
                      <Volume1 size={17} />
                    )}
                  </button>
                  <div className="vvp-volume-slider-wrap">
                    <SpringSlider
                      value={isMuted ? 0 : volume * 100}
                      onChange={handleVolumeChange}
                      ariaLabel="Volume"
                    />
                  </div>
                </div>
              </div>

              <div className="vvp-controls-right">
                <div className="vvp-speed-group" role="group" aria-label="Velocidade de reprodução">
                  {PLAYBACK_SPEEDS.map((speed) => (
                    <button
                      key={speed}
                      type="button"
                      className={`vvp-speed-btn${playbackSpeed === speed ? ' is-active' : ''}`}
                      onClick={() => handleSpeed(speed)}
                    >
                      {speed}x
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  className="vvp-icon-btn"
                  onClick={toggleFullscreen}
                  aria-label={isFullscreen ? 'Sair da tela cheia' : 'Tela cheia'}
                >
                  {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
