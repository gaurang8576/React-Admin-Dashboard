import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './ScreenSaver.module.css';
import { SCREENSAVER_IMAGES, DISPLAY_DURATION, TRANSITION_DURATION } from '../../data/screensaverData';

const Screensaver = () => {
  const navigate = useNavigate();
  const [current, setCurrent]             = useState(0);
  const [prev, setPrev]                   = useState(null);
  const [transitioning, setTransitioning] = useState(false);
  const timerRef      = useRef(null);
  const transitionRef = useRef(null);

  useEffect(() => {
    timerRef.current = setTimeout(() => {
      const next = current + 1;
      if (next >= SCREENSAVER_IMAGES.length) { navigate('/login'); return; }
      setPrev(current); setCurrent(next); setTransitioning(true);
      transitionRef.current = setTimeout(() => { setPrev(null); setTransitioning(false); }, TRANSITION_DURATION);
    }, DISPLAY_DURATION);
    return () => { clearTimeout(timerRef.current); clearTimeout(transitionRef.current); };
  }, [current, navigate]);

  const goTo = (index) => {
    if (transitioning || index === current) return;
    clearTimeout(timerRef.current); clearTimeout(transitionRef.current);
    setPrev(current); setCurrent(index); setTransitioning(true);
    transitionRef.current = setTimeout(() => { setPrev(null); setTransitioning(false); }, TRANSITION_DURATION);
  };

  return (
    <div className={styles.wrapper}>
      {SCREENSAVER_IMAGES.map((img, i) => {
        const isActive = i === current, isLeaving = i === prev;
        return (
          <div key={i} className={styles.slide} style={{
            opacity: isActive ? 1 : 0,
            transform: isActive && transitioning ? 'scale(1.04)' : isActive ? 'scale(1)' : isLeaving ? 'scale(1.04)' : 'scale(1)',
            transition: `opacity ${TRANSITION_DURATION}ms ease-in-out, transform ${TRANSITION_DURATION}ms ease-in-out`,
            zIndex: isActive ? 2 : isLeaving ? 1 : 0,
          }}>
            <img src={img.src} alt={img.label} className={styles.slideImg} />
            <div className={styles.slideOverlay} />
          </div>
        );
      })}
      <button onClick={() => navigate('/login')} className={styles.skipBtn}>
        Skip <span className={styles.skipArrow}>→</span>
      </button>
      <div className={styles.progressTrack}>
        <div key={current} className={`${styles.progressBar} ${styles.animateProgressBar}`}
          style={{ animationDuration: `${DISPLAY_DURATION}ms` }} />
      </div>
      <div className={styles.labelWrapper}>
        <p key={current} className={`${styles.label} ${styles.animateFadeUp}`}>
          {SCREENSAVER_IMAGES[current].label}
        </p>
      </div>
      <div className={styles.dots}>
        {SCREENSAVER_IMAGES.map((_, i) => (
          <button key={i} onClick={() => goTo(i)} aria-label={`Go to image ${i + 1}`} className={styles.dotBtn}>
            {i === current && <span className={styles.dotPing} />}
            <span className={styles.dot} style={{
              width:      i === current ? '12px' : '8px',
              height:     i === current ? '12px' : '8px',
              background: i === current ? 'white' : 'rgba(255,255,255,0.35)',
              boxShadow:  i === current ? '0 0 10px rgba(255,255,255,0.7)' : 'none',
            }} />
          </button>
        ))}
      </div>
    </div>
  );
};

export default Screensaver;
