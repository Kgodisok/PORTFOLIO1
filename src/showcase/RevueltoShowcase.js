import { useEffect, useRef, useState } from 'react';
import './RevueltoShowcase.css';

const FRAMES = [
  { deg: 0, src: '/images/revuelto/angle_000.jpg', mirror: false, label: 'FRONT 3/4' },
  { deg: 90, src: '/images/revuelto/angle_090.jpg', mirror: false, label: 'LEFT PROFILE' },
  { deg: 135, src: '/images/revuelto/angle_225.jpg', mirror: true, label: 'REAR-LEFT 3/4' },
  { deg: 180, src: '/images/revuelto/angle_180.jpg', mirror: false, label: 'REAR AERO' },
  { deg: 225, src: '/images/revuelto/angle_225.jpg', mirror: false, label: 'REAR-RIGHT 3/4' },
  { deg: 270, src: '/images/revuelto/angle_270.jpg', mirror: false, label: 'RIGHT PROFILE' },
  { deg: 315, src: '/images/revuelto/angle_000.jpg', mirror: true, label: 'FRONT-RIGHT 3/4' },
];

const QUICK_VIEWS = [
  { label: 'FRONT 3/4', deg: 0 },
  { label: 'SIDE L', deg: 90 },
  { label: 'REAR', deg: 180 },
  { label: 'SIDE R', deg: 270 },
];

function getFrameBlend(angleDeg) {
  const norm = ((angleDeg % 360) + 360) % 360;
  let idxA = 0;
  for (let i = 0; i < FRAMES.length; i++) {
    if (norm >= FRAMES[i].deg) {
      idxA = i;
    }
  }
  const idxB = (idxA + 1) % FRAMES.length;
  const startDeg = FRAMES[idxA].deg;
  const endDeg = idxB === 0 ? 360 : FRAMES[idxB].deg;
  const span = Math.max(endDeg - startDeg, 1);
  const t = Math.min(Math.max((norm - startDeg) / span, 0), 1);
  return { frameA: FRAMES[idxA], frameB: FRAMES[idxB], t, norm };
}

const RevueltoShowcase = () => {
  const sectionRef = useRef(null);
  const dragOffsetRef = useRef(0);
  const isDraggingRef = useRef(false);
  const lastXRef = useRef(0);
  const autoSpinRef = useRef(false);

  const [angleDeg, setAngleDeg] = useState(0);
  const [autoSpin, setAutoSpin] = useState(false);

  // Preload all studio images for zero-flicker transitions
  useEffect(() => {
    const uniqueSrcs = [...new Set(FRAMES.map((f) => f.src))];
    uniqueSrcs.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    autoSpinRef.current = autoSpin;
  }, [autoSpin]);

  // Scroll-linked 360 rotation + optional auto-spin loop
  useEffect(() => {
    let rafId;
    let currentDeg = 0;
    let targetDeg = 0;

    const computeScrollTarget = () => {
      if (!sectionRef.current) return 0;
      const rect = sectionRef.current.getBoundingClientRect();
      const scrollable = Math.max(rect.height - window.innerHeight, 1);
      const progress = Math.min(Math.max(-rect.top / scrollable, 0), 1);
      return progress * 360;
    };

    const handleScroll = () => {
      targetDeg = computeScrollTarget() + dragOffsetRef.current;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      if (autoSpinRef.current && !isDraggingRef.current) {
        dragOffsetRef.current = (dragOffsetRef.current + 0.45) % 360;
        targetDeg = computeScrollTarget() + dragOffsetRef.current;
      }
      currentDeg += (targetDeg - currentDeg) * 0.14;
      setAngleDeg(currentDeg);
    };
    tick();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handlePointerDown = (e) => {
    isDraggingRef.current = true;
    lastXRef.current = e.clientX;
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    dragOffsetRef.current += dx * 0.45;
    window.dispatchEvent(new Event('scroll'));
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  const jumpToAngle = (deg) => {
    setAutoSpin(false);
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const scrollable = Math.max(rect.height - window.innerHeight, 1);
    const progress = Math.min(Math.max(-rect.top / scrollable, 0), 1);
    dragOffsetRef.current = deg - progress * 360;
    window.dispatchEvent(new Event('scroll'));
  };

  const { frameA, frameB, t, norm } = getFrameBlend(angleDeg);
  const displayDeg = Math.round(norm) % 360;
  // Subtle perspective yaw between keyframes for smooth continuous motion feel
  const tiltA = (t * -4).toFixed(2);
  const tiltB = ((1 - t) * 4).toFixed(2);

  return (
    <section id="showcase" ref={sectionRef} className="revuelto-scroll-track">
      <div className="revuelto-sticky-stage">
        <div className="revuelto-header">
          <span className="section-eyebrow">
            <span className="pulse-dot" /> CARBON-FIBER FLAGSHIP // 360° STUDIO RIG
          </span>
          <h2 className="section-heading">Lamborghini Revuelto SV — Nero Carbonio</h2>
          <p className="revuelto-desc">
            Scroll down to orbit the exposed carbon-fiber V12 hybrid flagship 360°, or drag horizontally to inspect every aerodynamic angle.
          </p>
        </div>

        <div className="revuelto-viewport-wrapper">
          <div className="hud-corner hud-top-left">
            <span className="hud-label">ORBIT_AZIMUTH // {frameA.label}</span>
            <span className="hud-value">{String(displayDeg).padStart(3, '0')}° / 360°</span>
          </div>

          <div className="hud-corner hud-top-right">
            <button
              type="button"
              className={`hud-toggle-btn ${autoSpin ? 'active' : ''}`}
              onClick={() => setAutoSpin((s) => !s)}
            >
              {autoSpin ? 'AUTO-ORBIT: ON' : 'AUTO-ORBIT: OFF'}
            </button>
          </div>

          <div
            className="revuelto-stage-canvas"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            title="Scroll page or drag left/right to rotate 360°"
          >
            <img
              src={frameA.src}
              alt={`Black Carbon Fiber Lamborghini Revuelto SV - ${frameA.label}`}
              draggable={false}
              className="revuelto-studio-img"
              style={{
                opacity: 1 - t,
                transform: `${frameA.mirror ? 'scaleX(-1) ' : ''}perspective(1400px) rotateY(${tiltA}deg)`,
              }}
            />
            <img
              src={frameB.src}
              alt={`Black Carbon Fiber Lamborghini Revuelto SV - ${frameB.label}`}
              draggable={false}
              className="revuelto-studio-img"
              style={{
                opacity: t,
                transform: `${frameB.mirror ? 'scaleX(-1) ' : ''}perspective(1400px) rotateY(${tiltB}deg)`,
              }}
            />
            <div className="studio-vignette" />
            <div className="turntable-arc" />
          </div>

          <div className="revuelto-controls-bar">
            <div className="angle-pills">
              <span className="swatch-label">CAMERA //</span>
              {QUICK_VIEWS.map((view) => (
                <button
                  key={view.label}
                  type="button"
                  className={`angle-pill-btn ${Math.abs(displayDeg - view.deg) < 25 ? 'selected' : ''}`}
                  onClick={() => jumpToAngle(view.deg)}
                >
                  {view.label}
                </button>
              ))}
            </div>

            <div className="telemetry-specs">
              <div className="spec-pill">
                <span className="spec-k">POWERTRAIN</span>
                <span className="spec-v">6.5L V12 + 3 E-MOTORS</span>
              </div>
              <div className="spec-pill">
                <span className="spec-k">CHASSIS</span>
                <span className="spec-v">FORGED CARBON</span>
              </div>
              <div className="spec-pill">
                <span className="spec-k">OUTPUT</span>
                <span className="spec-v">1,001 HP // 2.5s</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RevueltoShowcase;
