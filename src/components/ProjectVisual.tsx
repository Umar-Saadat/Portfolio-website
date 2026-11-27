import { useState } from 'react';
import type { PortfolioProject } from '../data/portfolioData';

interface ProjectVisualProps {
  project: PortfolioProject;
  aspect?: 'wide' | 'card';
}

export function ProjectVisual({ project, aspect = 'card' }: ProjectVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const aspectClass = aspect === 'wide' ? 'aspect-[16/9]' : 'aspect-[16/10]';

  if (project.visualType === 'image' && project.image && !imgFailed) {
    return (
      <div
        className={`relative ${aspectClass} w-full overflow-hidden border-b border-white/[0.08] bg-[#080B0D]`}
      >
        <img
          src={project.image}
          alt={`${project.name} — ${project.category} visual preview`}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121A1D] via-transparent to-transparent opacity-60"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative ${aspectClass} w-full overflow-hidden border-b border-white/[0.08] bg-[#080B0D] p-5`}
    >
      {project.visualType === 'ledgermate' && (
        <svg
          viewBox="0 0 480 280"
          role="img"
          aria-label="LedgerMate account ledger architectural preview"
          className="h-full w-full"
        >
          <rect
            x="20"
            y="24"
            width="440"
            height="232"
            fill="#0D1316"
            stroke="rgba(255,255,255,0.1)"
          />
          <line
            x1="20"
            y1="62"
            x2="460"
            y2="62"
            stroke="rgba(255,255,255,0.08)"
          />
          <rect x="40" y="38" width="90" height="8" fill="#35D6C3" opacity="0.8" />
          <rect x="370" y="38" width="70" height="8" fill="#B6FF4A" opacity="0.85" />
          {/* Ledger transaction rows */}
          {[90, 126, 162, 198, 228].map((y, idx) => (
            <g key={y}>
              <line
                x1="40"
                y1={y + 18}
                x2="440"
                y2={y + 18}
                stroke="rgba(255,255,255,0.05)"
              />
              <rect
                x="40"
                y={y}
                width={idx % 2 === 0 ? 140 : 110}
                height="7"
                fill="#F5F7F5"
                opacity={0.22 + idx * 0.08}
              />
              <rect
                x="230"
                y={y}
                width="70"
                height="7"
                fill="#35D6C3"
                opacity="0.35"
              />
              <rect
                x="365"
                y={y}
                width="75"
                height="7"
                fill={idx === 1 ? '#B6FF4A' : '#929C9A'}
                opacity={idx === 1 ? 0.9 : 0.4}
              />
            </g>
          ))}
        </svg>
      )}

      {project.visualType === 'car-price' && (
        <svg
          viewBox="0 0 480 280"
          role="img"
          aria-label="Car Price Prediction linear regression model preview"
          className="h-full w-full"
        >
          {/* Coordinate grid */}
          {[60, 110, 160, 210].map((y) => (
            <line
              key={y}
              x1="44"
              y1={y}
              x2="444"
              y2={y}
              stroke="rgba(255,255,255,0.06)"
            />
          ))}
          <line
            x1="44"
            y1="230"
            x2="444"
            y2="230"
            stroke="rgba(255,255,255,0.22)"
          />
          <line
            x1="44"
            y1="38"
            x2="44"
            y2="230"
            stroke="rgba(255,255,255,0.22)"
          />
          {/* Regression fit line */}
          <line
            x1="68"
            y1="205"
            x2="424"
            y2="62"
            stroke="#B6FF4A"
            strokeWidth="2.5"
          />
          {/* Confidence corridor */}
          <polygon
            points="68,218 424,78 424,46 68,192"
            fill="#35D6C3"
            opacity="0.08"
          />
          {/* Scatter observations */}
          {[
            [90, 198],
            [125, 178],
            [154, 182],
            [185, 152],
            [218, 148],
            [256, 125],
            [295, 118],
            [334, 92],
            [372, 85],
            [405, 68],
          ].map(([cx, cy]) => (
            <circle
              key={`${cx}-${cy}`}
              cx={cx}
              cy={cy}
              r="4.5"
              fill="#080B0D"
              stroke="#35D6C3"
              strokeWidth="2"
            />
          ))}
        </svg>
      )}

      {project.visualType === 'gemini-chatbot' && (
        <svg
          viewBox="0 0 480 280"
          role="img"
          aria-label="Gemini AI Chatbot conversational stream visual preview"
          className="h-full w-full"
        >
          {/* User prompt block */}
          <rect
            x="170"
            y="38"
            width="270"
            height="46"
            fill="#121A1D"
            stroke="rgba(255,255,255,0.12)"
          />
          <rect x="192" y="54" width="160" height="6" fill="#F5F7F5" opacity="0.55" />
          <rect x="192" y="66" width="105" height="6" fill="#929C9A" opacity="0.4" />
          {/* Stream connector */}
          <line
            x1="120"
            y1="84"
            x2="120"
            y2="112"
            stroke="#35D6C3"
            strokeDasharray="3 3"
          />
          {/* Assistant response block */}
          <rect
            x="40"
            y="112"
            width="315"
            height="86"
            fill="#101619"
            stroke="#35D6C3"
            strokeOpacity="0.45"
          />
          <rect x="62" y="132" width="230" height="6" fill="#F5F7F5" opacity="0.72" />
          <rect x="62" y="148" width="260" height="6" fill="#929C9A" opacity="0.5" />
          <rect x="62" y="164" width="175" height="6" fill="#929C9A" opacity="0.45" />
          <rect x="244" y="162" width="8" height="10" fill="#B6FF4A" />
          {/* Composer bar */}
          <rect
            x="40"
            y="218"
            width="400"
            height="34"
            fill="#0D1316"
            stroke="rgba(255,255,255,0.12)"
          />
          <rect x="380" y="226" width="48" height="18" fill="#B6FF4A" />
        </svg>
      )}

      {project.visualType === 'racing-game' && (
        <svg
          viewBox="0 0 480 280"
          role="img"
          aria-label="2D Car Racing Game OpenGL track geometry preview"
          className="h-full w-full"
        >
          {/* OpenGL wireframe track bounds */}
          <rect
            x="110"
            y="16"
            width="260"
            height="248"
            fill="#0D1316"
            stroke="rgba(255,255,255,0.16)"
          />
          {/* Center dashed road markings */}
          <line
            x1="240"
            y1="24"
            x2="240"
            y2="256"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="2"
            strokeDasharray="14 14"
          />
          {/* Track edge rails */}
          <line x1="126" y1="16" x2="126" y2="264" stroke="#35D6C3" strokeOpacity="0.5" />
          <line x1="354" y1="16" x2="354" y2="264" stroke="#35D6C3" strokeOpacity="0.5" />
          {/* Rival car bounding box */}
          <rect
            x="156"
            y="60"
            width="42"
            height="72"
            fill="#121A1D"
            stroke="#35D6C3"
            strokeWidth="1.5"
          />
          <rect x="164" y="76" width="26" height="18" fill="#35D6C3" opacity="0.3" />
          {/* Player car vector chassis */}
          <rect
            x="278"
            y="152"
            width="46"
            height="78"
            fill="#121A1D"
            stroke="#B6FF4A"
            strokeWidth="2"
          />
          <rect x="286" y="170" width="30" height="20" fill="#B6FF4A" opacity="0.35" />
          {/* Collision vector trajectory */}
          <path
            d="M 301 150 C 301 120, 260 112, 260 66"
            fill="none"
            stroke="#B6FF4A"
            strokeDasharray="4 4"
            strokeOpacity="0.7"
          />
        </svg>
      )}

      {project.visualType === 'image' && imgFailed && (
        <div className="flex h-full w-full flex-col items-center justify-center border border-white/[0.08] bg-[#101619] p-6 text-center">
          <span className="font-mono text-xs text-[#35D6C3]">
            {project.index} · {project.category}
          </span>
          <p className="mt-2 font-display text-lg font-semibold text-[#F5F7F5]">
            {project.name}
          </p>
        </div>
      )}
    </div>
  );
}
