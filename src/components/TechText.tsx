import { useState, useMemo, useRef, useEffect } from "react";

export interface TechTextProps {
  text: string;
  activeIndices?: number[];
  fontWeight?: number;
  fontSize?: number;
  reveal?: "letter" | "all";
  dashLength?: number;
  dashGap?: number;
  specks?: number;
  intro?: "none" | "fade";
  introDuration?: number;
  clickKick?: boolean;
  guides?: boolean;
  className?: string;
}

interface SpeckSeed {
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
  hollow: boolean;
}

const createSpecks = (count: number, seedOffset: number): SpeckSeed[] => {
  const list: SpeckSeed[] = [];
  for (let i = 0; i < count; i++) {
    const s1 = Math.sin((seedOffset + 1) * 91.7 + i * 37.3) * 10000;
    const s2 = Math.sin((seedOffset + 1) * 43.1 + i * 71.9) * 10000;
    const s3 = Math.sin((seedOffset + 1) * 17.5 + i * 53.1) * 10000;
    const r1 = s1 - Math.floor(s1);
    const r2 = s2 - Math.floor(s2);
    const r3 = s3 - Math.floor(s3);

    list.push({
      x: r1 * 136 - 18, // spread slightly outside bounding box (-18% to 118%)
      y: r2 * 132 - 16,
      size: 2.5 + r3 * 3.5,
      delay: r1 * 1.4,
      duration: 0.9 + r2 * 1.1,
      hollow: r3 > 0.55,
    });
  }
  return list;
};

interface TechLetterProps {
  char: string;
  index: number;
  dashLength: number;
  dashGap: number;
  specks: number;
  clickKick: boolean;
}

const TechLetter = ({
  char,
  index,
  dashLength,
  dashGap,
  specks,
  clickKick,
}: TechLetterProps) => {
  const sizerRef = useRef<HTMLSpanElement | null>(null);
  const [metrics, setMetrics] = useState({ width: 70, height: 96, fontSize: 100 });
  const [kicked, setKicked] = useState(false);

  const speckSeeds = useMemo(() => createSpecks(specks, index), [specks, index]);

  useEffect(() => {
    const el = sizerRef.current;
    if (!el) return;

    const measure = () => {
      const rect = el.getBoundingClientRect();
      const computed = window.getComputedStyle(el);
      const fs = parseFloat(computed.fontSize) || 100;
      if (rect.width > 0 && rect.height > 0) {
        setMetrics({
          width: Math.round(rect.width),
          height: Math.round(rect.height),
          fontSize: fs,
        });
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [char]);

  const handleClick = () => {
    if (!clickKick) return;
    setKicked(true);
    window.setTimeout(() => setKicked(false), 500);
  };

  const svgPadX = 6;
  const svgPadY = 6;
  const vbW = metrics.width + svgPadX * 2;
  const vbH = metrics.height + svgPadY * 2;

  return (
    <span
      className={`tech-text-letter ${kicked ? "is-kicked" : ""}`}
      onClick={handleClick}
    >
      {/* Hidden sizer preserves exact Bricolage Grotesque glyph width & baseline */}
      <span ref={sizerRef} className="tech-text-sizer" aria-hidden="true">
        {char}
      </span>

      {/* CAD / Figma-style bounding box (always visible by default) */}
      <span className="tech-text-bbox" aria-hidden="true">
        <span className="tech-text-handle tech-handle-tl" />
        <span className="tech-text-handle tech-handle-tr" />
        <span className="tech-text-handle tech-handle-bl" />
        <span className="tech-text-handle tech-handle-br" />
        <span className="tech-text-handle tech-handle-ml" />
        <span className="tech-text-handle tech-handle-mr" />
      </span>

      {/* True path-following SVG dashed outline */}
      <svg
        className="tech-text-svg"
        viewBox={`0 0 ${vbW} ${vbH}`}
        aria-hidden="true"
      >
        <text
          x="50%"
          y="50%"
          dominantBaseline="central"
          textAnchor="middle"
          className="tech-text-svg-glyph"
          style={{ fontSize: `${metrics.fontSize}px` }}
          strokeDasharray={`${dashLength} ${dashGap}`}
        >
          {char}
        </text>
      </svg>

      {/* Always-visible blinking square specks */}
      {specks > 0 && (
        <span className="tech-text-specks" aria-hidden="true">
          {speckSeeds.map((sp, i) => (
            <span
              key={i}
              className={`tech-text-speck ${sp.hollow ? "is-hollow" : ""}`}
              style={
                {
                  left: `${sp.x.toFixed(1)}%`,
                  top: `${sp.y.toFixed(1)}%`,
                  width: `${sp.size.toFixed(1)}px`,
                  height: `${sp.size.toFixed(1)}px`,
                  animationDelay: `${sp.delay.toFixed(2)}s`,
                  animationDuration: `${sp.duration.toFixed(2)}s`,
                } as React.CSSProperties
              }
            />
          ))}
        </span>
      )}
    </span>
  );
};

const TechText = ({
  text,
  activeIndices,
  dashLength = 4,
  dashGap = 2,
  specks = 15,
  clickKick = true,
  className = "",
}: TechTextProps) => {
  const chars = text.split("");
  const activeSet = useMemo(() => {
    if (activeIndices) return new Set(activeIndices);
    return new Set(chars.map((_, i) => i));
  }, [activeIndices, chars]);

  return (
    <span className={`tech-text-root ${className}`}>
      {chars.map((char, idx) =>
        activeSet.has(idx) ? (
          <TechLetter
            key={`${char}-${idx}`}
            char={char}
            index={idx}
            dashLength={dashLength}
            dashGap={dashGap}
            specks={specks}
            clickKick={clickKick}
          />
        ) : (
          <span key={`${char}-${idx}`} className="tech-text-plain">
            {char}
          </span>
        )
      )}
    </span>
  );
};

export default TechText;
