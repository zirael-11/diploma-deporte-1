import { useEffect, useRef, useState } from 'react';
import '../styles/account/_auth-layout.scss';

// Общий макет входа и регистрации: немое видео слева, форма справа.
export default function AuthLayout({ children }) {
  const video = useRef(null);
  const [unavailable, setUnavailable] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduceMotion(preference.matches);
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!video.current) return;
    video.current.muted = true;
    if (reduceMotion) video.current.pause();
    else video.current.play().catch(() => {});
  }, [reduceMotion]);

  return <main className={`auth-layout${unavailable ? ' auth-layout--form-only' : ''}`}>
    {!unavailable && <div className="auth-layout__media">
      <video ref={video} src="/videos/football.mp4" autoPlay={!reduceMotion}
        muted loop playsInline controls preload="metadata" disablePictureInPicture
        controlsList="nodownload noplaybackrate" title="DEPORTE football"
        onVolumeChange={event => { if (!event.currentTarget.muted) event.currentTarget.muted = true; }}
        onError={() => setUnavailable(true)} />
    </div>}
    <section className="auth-layout__form">{children}</section>
  </main>;
}
