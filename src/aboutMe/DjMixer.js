import { useEffect, useRef, useState } from "react";
import "./djMixer.css";

const DjMixer = () => {
  const sectionRef = useRef(null);
  const [angleDeg, setAngleDeg] = useState(0);

  // Scroll-linked 360 rotation through the section's scroll track,
  // same technique as the Revuelto showcase.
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
      targetDeg = computeScrollTarget();
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      currentDeg += (targetDeg - currentDeg) * 0.14;
      setAngleDeg(currentDeg);
    };
    tick();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const displayDeg = Math.round(((angleDeg % 360) + 360) % 360);

  return (
    <section id="dj" ref={sectionRef} className="dj-scroll-track">
      <div className="dj-sticky-stage">
        <div className="dj-header">
          <span className="section-eyebrow">
            <span className="pulse-dot" /> DECK ROOM // 360° SPIN
          </span>
          <h2 className="section-heading">DJ Software Engineer</h2>
          <p className="dj-desc">
            Scroll through this section to spin the Pioneer DDJ-400 a full 360°
            — the same way I blend code by day and beats by night.
          </p>
        </div>

        <div className="dj-stage-wrapper">
          <div className="hud-corner hud-top-left">
            <span className="hud-label">DECK_SPIN //</span>
            <span className="hud-value">
              {String(displayDeg).padStart(3, "0")}° / 360°
            </span>
          </div>

          <div className="dj-stage-canvas">
            <div className="dj-mixer-spin">
              <img
                src="/images/djMixer.jpg"
                alt="Rotating Pioneer DDJ-400 DJ mixer"
                className="dj-mixer-img"
                style={{ transform: `rotate(${angleDeg}deg)` }}
                draggable={false}
              />
            </div>
            <div className="turntable-arc" />
          </div>

          <div className="dj-controls-bar">
            <span className="dj-tag">DJ</span>
            <span className="dj-tag gold">SOFTWARE</span>
            <span className="dj-tag">ENGINEER</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DjMixer;
