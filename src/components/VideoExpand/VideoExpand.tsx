import type { ReactElement } from 'react';
import { useRef } from 'react';
import { useVideoStore } from '../../stores/videoStore';

const VideoExpand = (): ReactElement => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const isHovering = useVideoStore((state) => state.setIsVideoExpanded); 
  

  const handleMouseEnter = () => {
    videoRef.current?.play();
    isHovering(true);
  };

  const handleMouseLeave = () => {
    videoRef.current?.pause();
    isHovering(false);
  };

  return (
    <>
      <div style={styles.vOverlayWrapper}>
        <h1 style={styles.h1}>STATIC</h1>
      </div>

      <div 
        style={styles.videoWrapper}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="video-wrapper"
      >
        <div style={styles.videoContainer}>
            
          <div style={styles.vTextOverlay}>
            <h1 style={{ ...styles.h1, ...styles.suprise }}>GOOSE EGG</h1>
            <h1 style={styles.h1}>OR</h1>
            <h1 style={styles.h1}>DYNAMIC</h1>
          </div>
          <video 
            ref={videoRef} 
            src="./assets/circle-vid.mp4" 
            loop
            muted
            style={styles.video}
          />
        </div>
      </div>

      <style>{`
        .video-wrapper:hover {
          clip-path: circle(60% at 50% 50%) !important;
        }
      `}</style>
    </>
  );
};

const styles = {
  vOverlayWrapper: {
    height: '100vh',
    width: '100%',
    position: 'relative' as const,
    fontFamily: 'var(--primary-font)',
    paddingTop: '50px',
  },
  h1: {
    fontSize: '96px',
    letterSpacing: '-0.43px',
    margin: 0,
    lineHeight: 1,
    fontWeight: 'normal' as const,
    padding: 0,
    // color: 'white',
  },
  videoWrapper: {
    fontFamily: 'var(--primary-font)',
    backgroundColor: 'black',
    color: 'white',
    position: 'absolute' as const,
    zIndex: 1,
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    overflow: 'hidden' as const,
    clipPath: 'circle(225px at 50% 50%)',
    transition: 'clip-path 1.2s ease',
  },
  videoContainer: {
    position: 'relative' as const,
  },
  video: {
    width: '100vw',
    height: '100vh',
    objectFit: 'cover' as const,
  },
  vTextOverlay: {
    position: 'absolute' as const,
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  suprise: {
    color: 'transparent',
  },
};

export default VideoExpand;