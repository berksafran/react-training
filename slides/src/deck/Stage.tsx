import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';

export const STAGE_WIDTH = 1600;
export const STAGE_HEIGHT = 900;

/**
 * Renders children on a fixed 1600×900 canvas scaled to fit its container,
 * so every slide looks identical on any projector resolution.
 */
export function Stage({ children, className }: { children: ReactNode; className?: string }) {
  const frame = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const element = frame.current;
    if (!element) return;
    const update = () => {
      const { width, height } = element.getBoundingClientRect();
      setScale(Math.min(width / STAGE_WIDTH, height / STAGE_HEIGHT));
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`stage-frame ${className ?? ''}`} ref={frame}>
      <div
        className="stage"
        style={{ width: STAGE_WIDTH, height: STAGE_HEIGHT, transform: `translate(-50%, -50%) scale(${scale})` }}
      >
        {children}
      </div>
    </div>
  );
}
