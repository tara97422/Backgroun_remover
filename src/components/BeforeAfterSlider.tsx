import { useState, useRef } from "react";

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
}

const BeforeAfterSlider = ({ beforeSrc, afterSrc }: BeforeAfterSliderProps) => {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(0, Math.min(100, x)));
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-[4/3] rounded-xl overflow-hidden shadow-card cursor-col-resize select-none"
      onMouseMove={(e) => e.buttons === 1 && handleMove(e.clientX)}
      onTouchMove={(e) => handleMove(e.touches[0].clientX)}
    >
      {/* After (background removed) */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Crect%20width%3D%2210%22%20height%3D%2210%22%20fill%3D%22%23eee%22%2F%3E%3Crect%20x%3D%2210%22%20y%3D%2210%22%20width%3D%2210%22%20height%3D%2210%22%20fill%3D%22%23eee%22%2F%3E%3C%2Fsvg%3E')]">
        <img src={afterSrc} alt="After" className="w-full h-full object-contain" />
      </div>

      {/* Before (original) */}
      <div className="absolute inset-0 overflow-hidden" style={{ width: `${position}%` }}>
        <img src={beforeSrc} alt="Before" className="w-full h-full object-cover" style={{ width: `${100 / (position / 100)}%`, maxWidth: "none" }} />
      </div>

      {/* Slider line */}
      <div className="absolute top-0 bottom-0 w-0.5 bg-primary-foreground shadow-lg" style={{ left: `${position}%` }}>
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full gradient-primary shadow-soft flex items-center justify-center">
          <span className="text-primary-foreground text-xs font-bold">⇔</span>
        </div>
      </div>

      {/* Labels */}
      <span className="absolute top-3 left-3 text-xs font-medium bg-foreground/70 text-background px-2 py-0.5 rounded">Before</span>
      <span className="absolute top-3 right-3 text-xs font-medium bg-foreground/70 text-background px-2 py-0.5 rounded">After</span>
    </div>
  );
};

export default BeforeAfterSlider;
