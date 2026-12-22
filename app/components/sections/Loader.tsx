'use client';

import { useEffect, useState } from 'react';
import { Plane } from 'lucide-react';

export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [isHidden, setIsHidden] = useState(false);
  const [shouldRender, setShouldRender] = useState(true);

  useEffect(() => {
    const startTime = Date.now();
    const duration = 3500;

    const progressTimer = window.setInterval(() => {
      const elapsed = Date.now() - startTime;
      const value = Math.min(100, Math.floor((elapsed / duration) * 100));

      setProgress(value);

      if (value >= 100) {
        window.clearInterval(progressTimer);
      }
    }, 35);

    const hideTimer = window.setTimeout(() => {
      setIsHidden(true);
    }, 3900);

    const removeTimer = window.setTimeout(() => {
      setShouldRender(false);
    }, 4500);

    return () => {
      window.clearInterval(progressTimer);
      window.clearTimeout(hideTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (!shouldRender) return null;

  return (
    <div className={`airplane-loader ${isHidden ? 'is-hidden' : ''}`}>
      <div className="loader-content">
        <div className="plane-track">
          <div className="plane-track-line" />

          <div className="plane-flight" style={{ left: `${progress}%` }}>
            <Plane className="plane-icon" />
          </div>
        </div>

        <div className="loader-counter">
          <span>{progress}</span>
          <span className="counter-percent">%</span>
        </div>

        <p className="loader-text">
          Loading Portfolio
          <span className="loader-dots">...</span>
        </p>

        <div className="loader-progress">
          <div
            className="loader-progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
