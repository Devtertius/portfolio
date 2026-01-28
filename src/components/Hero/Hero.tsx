import type { ReactElement, RefObject } from 'react';
import { useEffect, useRef } from 'react';

import Circle from '../Common/Circle';

type HeroProps = {
  overlayRef: RefObject<HTMLDivElement>;
};



const Hero = ({ overlayRef }: HeroProps): ReactElement => {
  const heroRef = useRef<HTMLDivElement | null>(null);
  const animationFrameId = useRef<number | null>(null);

  const handleMouseMove = (event: MouseEvent) => {
    const heroEl = heroRef.current;
    const overlayEl = overlayRef.current;
    if (!heroEl || !overlayEl) return;

    const heroHeight = heroEl.offsetHeight;

    if (event.pageY <= heroHeight) {
      const x = Math.round((event.clientX / heroEl.offsetWidth) * 100);
      const y = Math.round((event.clientY / heroEl.offsetHeight) * 100);

      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }

      animationFrameId.current = requestAnimationFrame(() => {
        overlayEl.style.setProperty('--x', `${x}%`);
        overlayEl.style.setProperty('--y', `${y}%`);
      });
    } else {
      overlayEl.style.setProperty('--x', '120%');
      overlayEl.style.setProperty('--y', '120%');
    }
  };

  useEffect(() => {
    const overlayEl = overlayRef.current;
    if (!overlayEl) return;

    overlayEl.addEventListener('mousemove', handleMouseMove);
    return () => {
      overlayEl.removeEventListener('mousemove', handleMouseMove);
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [overlayRef]);

  return (
    <div ref={heroRef} style={styles.heroBase}>
      <div style={styles.heroContentWrapper}>
        <div style={styles.textContainer}>
          <h2 style={styles.h2}>I HAVE A</h2>
          <div style={styles.blurbox}>
            <h5 style={styles.h5}>PASSION</h5>
          </div>
          <h2 style={{ ...styles.h2, ...styles.crafting }}>FOR CRAFTING DIGITAL</h2>
          <h1 style={styles.h1}>EXPERIENCES</h1>
        </div>
        <div style={styles.circleBackdropContainer}>
          <Circle  />
        </div>
      </div>

      <div style={{ ...styles.overlay, ...styles.heroClip }}>
        <div style={styles.heroContentWrapper}>
          <div style={styles.textContainer}>
            <h2 style={styles.h2}>I HAVE A</h2>
            <div style={styles.box}>
              <h5 style={styles.h5}>PASSION</h5>
            </div>
            <h2 style={{ ...styles.h2, ...styles.crafting }}>FOR CRAFTING DIGITAL</h2>
            <h1 style={styles.h1}>EXPERIENCES</h1>
          </div>
          <div style={styles.circleBackdropContainer}>
            <Circle isClipVariant={true} />
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  heroBase: {
    width: '100%',
    height: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    backgroundColor: 'var(--main-color)',
    position: 'absolute' as const,
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    clipPath: 'circle(150px at var(--x, 120%) var(--y, 120%))',
    transition: 'clip-path 150ms, transform 0.5s 3s ease-out',
  },
  heroClip: {
    pointerEvents: 'none' as const,
  },
  heroContentWrapper: {
    height: '100vh',
    position: 'relative' as const,
  },
  textContainer: {
    zIndex: 1,
    position: 'relative' as const,
    pointerEvents: 'none' as const,
    height: '100%',
    textAlign: 'center' as const,
    paddingTop: '120px',
    fontFamily: 'var(--primary-font)',
    color: 'var(--secondary-color)',
  },
  h2: {
    fontSize: '96px',
    letterSpacing: '-0.43px',
    margin: 0,
    lineHeight: 1,
    fontWeight: 'normal' as const,
  },
  h1: {
    fontSize: '96px',
    letterSpacing: '-0.43px',
    margin: 0,
    lineHeight: 1,
    fontWeight: 'normal' as const,
  },
  crafting: {
    letterSpacing: '0.57px',
  },
  h5: {
    margin: 0,
    letterSpacing: '-3.43px',
    fontSize: '207px',
    lineHeight: 0.7,
    fontWeight: 'normal' as const,
  },
  blurbox: {
    margin: '180px 0',
    filter: 'blur(30px)',
  },
  box: {
    margin: '180px 0',
  },
  circleBackdropContainer: {
    height: '100vh',
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute' as const,
    top: 0,
    left: 0,
    zIndex: 0,
  },
};

export default Hero;