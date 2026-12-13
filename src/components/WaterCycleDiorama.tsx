import React, { useMemo } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Maximize2,
  Minimize2,
  Sparkles,
  X,
} from 'lucide-react';
import { CycleZone, WaterCycleStage } from '../data/waterCycleData';

interface WaterCycleDioramaProps {
  stages: WaterCycleStage[];
  activeStageId: string | null;
  hoveredStageId: string | null;
  discoveredIds: string[];
  zoneFilter: 'all' | CycleZone;
  temperature: number;
  humidity: number;
  isPlaying: boolean;
  isFullscreen: boolean;
  quizMode: boolean;
  quizFeedback: { selectedId: string; isCorrect: boolean } | null;
  onSelectStage: (id: string) => void;
  onHoverStage: (id: string | null) => void;
  onCloseTooltip: () => void;
  onStepStage: (direction: 'prev' | 'next') => void;
  onToggleFullscreen: () => void;
}

export const WaterCycleDiorama: React.FC<WaterCycleDioramaProps> = ({
  stages,
  activeStageId,
  hoveredStageId,
  discoveredIds,
  zoneFilter,
  temperature,
  humidity,
  isPlaying,
  isFullscreen,
  quizMode,
  quizFeedback,
  onSelectStage,
  onHoverStage,
  onCloseTooltip,
  onStepStage,
  onToggleFullscreen,
}) => {
  // Show pinned active stage first; otherwise preview hovered stage (outside quiz mode)
  const visibleTooltipStageId = activeStageId ?? (!quizMode ? hoveredStageId : null);

  const tooltipStage = useMemo(
    () => stages.find((s) => s.id === visibleTooltipStageId) ?? null,
    [stages, visibleTooltipStageId]
  );

  // Dynamic environmental parameters from sliders
  const sunScale = 0.85 + ((temperature - 5) / 35) * 0.4;
  const cloudOpacity = 0.45 + (humidity / 100) * 0.55;
  const isRaining = humidity >= 55;
  const stormIntensity = humidity >= 78;
  const evaporationRate = (temperature - 5) / 35; // 0..1
  const snowmeltScale = 0.4 + evaporationRate * 0.9;
  const flowDuration = isPlaying
    ? `${Math.max(1.1, 3.0 - evaporationRate * 1.3).toFixed(2)}s`
    : '0s';

  // Smart Info-Bulle placement: horizontally opposite the pin and vertically clamped/centered so it never clips
  const getTooltipStyle = (stage: WaterCycleStage): React.CSSProperties => {
    const placeLeft = stage.x > 52;

    const style: React.CSSProperties = {
      zIndex: 35,
    };

    if (placeLeft) {
      style.right = `${Math.min(58, Math.max(2, 100 - stage.x + 2.5))}%`;
    } else {
      style.left = `${Math.min(58, Math.max(2, stage.x + 2.5))}%`;
    }

    if (stage.y <= 36) {
      style.top = '3%';
    } else if (stage.y >= 64) {
      style.bottom = '3%';
    } else {
      style.top = '50%';
      style.transform = 'translateY(-50%)';
    }

    return style;
  };

  return (
    <div className="relative w-full rounded-2xl border border-slate-200 bg-white shadow-sm">
      {/* Main Interactive Cross-Section Canvas */}
      <div
        className="relative w-full aspect-[1000/620] select-none bg-sky-100 rounded-2xl"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            onCloseTooltip();
          }
        }}
      >
        <div className="absolute inset-0 overflow-hidden rounded-2xl">
          <svg
            viewBox="0 0 1000 620"
            className="h-full w-full block"
            role="img"
            aria-label="Illustration interactive du cycle de l'eau"
            onClick={() => onCloseTooltip()}
          >
          <defs>
            <linearGradient id="skyGradient" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                stopColor={stormIntensity ? '#476A8A' : '#58AEE3'}
              />
              <stop
                offset="55%"
                stopColor={stormIntensity ? '#8BAAC4' : '#B5E2FA'}
              />
              <stop offset="100%" stopColor="#EBF7FE" />
            </linearGradient>

            <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FDE047" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#FACC15" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#FEF08A" stopOpacity="0" />
            </radialGradient>

            <linearGradient id="oceanGradient" x1="0" y1="0" x2="0.2" y2="1">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="35%" stopColor="#0284C7" />
              <stop offset="100%" stopColor="#0C4A6E" />
            </linearGradient>

            <linearGradient id="mountainRock" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#94A3B8" />
              <stop offset="45%" stopColor="#64748B" />
              <stop offset="100%" stopColor="#475569" />
            </linearGradient>

            <linearGradient id="valleyGreen" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#86EFAC" />
              <stop offset="50%" stopColor="#4ADE80" />
              <stop offset="100%" stopColor="#16A34A" />
            </linearGradient>

            <linearGradient id="soilUpper" x1="0" y1="0" x2="0.4" y2="1">
              <stop offset="0%" stopColor="#9A6B4C" />
              <stop offset="100%" stopColor="#6D442B" />
            </linearGradient>

            <linearGradient id="soilDeep" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#5C3622" />
              <stop offset="100%" stopColor="#3E2416" />
            </linearGradient>

            <linearGradient id="aquiferWater" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#1D4ED8" stopOpacity="0.85" />
              <stop offset="65%" stopColor="#0284C7" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#0369A1" stopOpacity="0.95" />
            </linearGradient>

            <linearGradient id="lakeGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#0369A1" />
            </linearGradient>

            <marker
              id="arrowBlue"
              viewBox="0 0 10 10"
              refX="6"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#0284C7" />
            </marker>

            <marker
              id="arrowLight"
              viewBox="0 0 10 10"
              refX="6"
              refY="5"
              markerWidth="5.5"
              markerHeight="5.5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#E0F2FE" />
            </marker>
          </defs>

          {/* 1. Sky Backdrop */}
          <rect x="0" y="0" width="1000" height="620" fill="url(#skyGradient)" />

          {/* 2. Sun (top right, reactive to temperature) */}
          <g transform={`translate(895, 76) scale(${sunScale})`}>
            <circle
              cx="0"
              cy="0"
              r="72"
              fill="url(#sunGlow)"
              className="animate-sun-pulse"
            />
            <circle cx="0" cy="0" r="30" fill="#FACC15" />
            <circle cx="0" cy="0" r="23" fill="#FEF08A" />
            {/* Crisp sun rays */}
            {Array.from({ length: 12 }).map((_, i) => {
              const angle = (i * 30 * Math.PI) / 180;
              const x1 = Math.cos(angle) * 35;
              const y1 = Math.sin(angle) * 35;
              const x2 = Math.cos(angle) * 46;
              const y2 = Math.sin(angle) * 46;
              return (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="#FDE047"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              );
            })}
          </g>

          {/* 3. Distant Mountain Silhouettes */}
          <path
            d="M 0 265 L 75 180 L 145 210 L 245 145 L 340 215 L 430 165 L 545 245 L 650 280 L 760 315 L 1000 330 L 1000 430 L 0 430 Z"
            fill="#94B5CE"
            opacity="0.55"
          />

          {/* 4. Volcano Peak (left background) */}
          <g>
            <path d="M 118 190 L 154 128 L 166 128 L 204 190 Z" fill="#645853" />
            <path d="M 154 128 L 160 135 L 166 128 Z" fill="#F97316" />
            {/* Volcanic steam plume */}
            <g className={isPlaying ? 'animate-rise-vapor' : ''}>
              <ellipse cx="160" cy="112" rx="14" ry="8" fill="#E2E8F0" opacity="0.85" />
              <ellipse cx="172" cy="96" rx="20" ry="11" fill="#F1F5F9" opacity="0.7" />
              <ellipse cx="188" cy="82" rx="24" ry="12" fill="#FFFFFF" opacity="0.55" />
            </g>
          </g>

          {/* 5. Main Snowy Alpine Massif (left) */}
          <path
            d="M 0 365 L 0 215 L 52 170 L 102 208 L 152 152 L 222 205 L 298 258 L 380 285 L 435 320 L 435 420 L 0 420 Z"
            fill="url(#mountainRock)"
          />
          {/* Snow & Glacier Cap */}
          <path
            d="M 0 215 L 52 170 L 102 208 L 152 152 L 222 205 L 256 230 L 210 245 L 185 228 L 150 250 L 118 228 L 80 255 L 40 238 L 0 262 Z"
            fill="#F8FAFC"
          />
          {/* Glacier ice shading */}
          <path
            d="M 152 152 L 168 182 L 146 218 L 118 228 L 138 184 Z"
            fill="#E0F2FE"
          />

          {/* 6. Green Valley, Coastal Hills & Vegetation */}
          <path
            d="M 185 330 Q 285 292 385 315 Q 505 275 645 318 Q 730 342 785 365 L 665 445 L 220 435 Z"
            fill="url(#valleyGreen)"
          />
          {/* Darker rolling foothill */}
          <path
            d="M 390 360 Q 525 325 685 352 Q 748 365 785 380 L 725 428 L 360 425 Z"
            fill="#22C55E"
            opacity="0.7"
          />

          {/* Stylized Forest Trees (Plantes - Évapotranspiration) */}
          {[
            { x: 585, y: 318, s: 1 },
            { x: 608, y: 326, s: 1.15 },
            { x: 632, y: 315, s: 0.95 },
            { x: 656, y: 329, s: 1.08 },
            { x: 682, y: 336, s: 0.9 },
            { x: 530, y: 336, s: 0.85 },
          ].map((tree, idx) => (
            <g
              key={idx}
              transform={`translate(${tree.x}, ${tree.y}) scale(${tree.s})`}
            >
              <rect x="-2.5" y="4" width="5" height="12" fill="#6B4423" />
              <circle cx="0" cy="-2" r="12" fill="#15803D" />
              <circle cx="-5" cy="2" r="9" fill="#16A34A" />
              <circle cx="5" cy="2" r="9" fill="#22C55E" />
            </g>
          ))}

          {/* Small Animal Silhouette (Animaux) near hillside */}
          <g transform="translate(565, 365)">
            <ellipse cx="0" cy="0" rx="7" ry="4" fill="#78350F" />
            <circle cx="6" cy="-4" r="3" fill="#78350F" />
            <line x1="-4" y1="3" x2="-4" y2="9" stroke="#78350F" strokeWidth="1.6" />
            <line x1="4" y1="3" x2="4" y2="9" stroke="#78350F" strokeWidth="1.6" />
          </g>

          {/* 7. Ocean Basin (right side) */}
          <path
            d="M 650 375 L 1000 375 L 1000 620 L 575 620 Q 615 510 650 375 Z"
            fill="url(#oceanGradient)"
          />
          {/* Ocean wave sheen */}
          <path
            d="M 672 392 Q 730 386 790 392 T 910 392 T 990 392"
            fill="none"
            stroke="#BAE6FD"
            strokeWidth="2.5"
            opacity="0.7"
          />
          <path
            d="M 710 422 Q 775 416 845 422 T 975 422"
            fill="none"
            stroke="#7DD3FC"
            strokeWidth="2"
            opacity="0.5"
          />

          {/* 8. River, Snowmelt & Freshwater Lake */}
          {/* Snowmelt channels */}
          <path
            d="M 155 245 Q 190 278 212 316"
            fill="none"
            stroke="#38BDF8"
            strokeWidth={3.5 * snowmeltScale}
            strokeLinecap="round"
          />
          <path
            d="M 118 258 Q 152 292 184 328"
            fill="none"
            stroke="#38BDF8"
            strokeWidth={3 * snowmeltScale}
            strokeLinecap="round"
          />
          {/* Winding River (Débit des rivières) */}
          <path
            d="M 212 316 Q 275 335 322 355 Q 370 378 395 402"
            fill="none"
            stroke="#0EA5E9"
            strokeWidth="8"
            strokeLinecap="round"
          />
          {/* Freshwater Lake (Stockage d'eau douce) */}
          <ellipse cx="432" cy="412" rx="68" ry="19" fill="url(#lakeGradient)" />
          <ellipse
            cx="432"
            cy="409"
            rx="54"
            ry="11"
            fill="#7DD3FC"
            opacity="0.35"
          />
          {/* River outlet to ocean */}
          <path
            d="M 495 410 Q 565 404 655 390"
            fill="none"
            stroke="#0EA5E9"
            strokeWidth="7"
            strokeLinecap="round"
          />

          {/* Surface Runoff Arrows (Ruissellement) */}
          <path
            d="M 465 304 Q 525 325 572 365"
            fill="none"
            stroke="#0284C7"
            strokeWidth="3.5"
            strokeDasharray={isPlaying ? '7 5' : undefined}
            style={isPlaying ? { animationDuration: flowDuration } : undefined}
            className={isPlaying ? 'animate-flow-dash' : ''}
            markerEnd="url(#arrowBlue)"
          />
          <path
            d="M 520 315 Q 590 330 650 368"
            fill="none"
            stroke="#0284C7"
            strokeWidth="3.5"
            strokeDasharray={isPlaying ? '7 5' : undefined}
            style={isPlaying ? { animationDuration: flowDuration } : undefined}
            className={isPlaying ? 'animate-flow-dash' : ''}
            markerEnd="url(#arrowBlue)"
          />

          {/* 9. Geological Subsurface Cross-Section */}
          <path
            d="M 0 348 L 125 385 L 220 415 L 355 426 L 445 430 L 540 432 L 642 385 L 656 445 Q 615 540 578 620 L 0 620 Z"
            fill="url(#soilUpper)"
          />
          {/* Deep bedrock stratum */}
          <path
            d="M 0 470 Q 190 520 390 555 L 598 552 L 578 620 L 0 620 Z"
            fill="url(#soilDeep)"
          />

          {/* Deep Groundwater Aquifer Storage (Stockage de l'eau souterraine) */}
          <path
            d="M 0 515 Q 190 560 410 582 L 588 578 L 578 620 L 0 620 Z"
            fill="url(#aquiferWater)"
          />

          {/* Spring (Source) emerging on hillside */}
          <ellipse cx="272" cy="406" rx="22" ry="7" fill="#0EA5E9" />
          <path
            d="M 288 407 Q 332 414 368 412"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Infiltration & Groundwater Flow Arrows */}
          <g>
            {/* Deep infiltration arrow (far left) */}
            <path
              d="M 45 368 Q 75 455 155 518 Q 225 568 335 588"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="5.5"
              strokeDasharray={isPlaying ? '10 8' : undefined}
              style={isPlaying ? { animationDuration: flowDuration } : undefined}
              className={isPlaying ? 'animate-flow-dash' : ''}
              markerEnd="url(#arrowLight)"
            />
            {/* Secondary infiltration branch feeding Spring */}
            <path
              d="M 96 410 Q 170 438 248 408"
              fill="none"
              stroke="#7DD3FC"
              strokeWidth="4"
              strokeDasharray={isPlaying ? '8 6' : undefined}
              style={isPlaying ? { animationDuration: flowDuration } : undefined}
              className={isPlaying ? 'animate-flow-dash' : ''}
              markerEnd="url(#arrowLight)"
            />
            {/* Subsurface flow to freshwater lake & ocean */}
            <path
              d="M 162 475 Q 290 525 405 445"
              fill="none"
              stroke="#7DD3FC"
              strokeWidth="4"
              strokeDasharray={isPlaying ? '8 6' : undefined}
              style={isPlaying ? { animationDuration: flowDuration } : undefined}
              className={isPlaying ? 'animate-flow-dash' : ''}
              markerEnd="url(#arrowLight)"
            />
            <path
              d="M 275 538 Q 430 562 615 510"
              fill="none"
              stroke="#7DD3FC"
              strokeWidth="4.5"
              strokeDasharray={isPlaying ? '8 6' : undefined}
              style={isPlaying ? { animationDuration: flowDuration } : undefined}
              className={isPlaying ? 'animate-flow-dash' : ''}
              markerEnd="url(#arrowLight)"
            />
          </g>

          {/* 10. Valley Fog & Morning Dew (Brouillard et rosée) */}
          <g opacity={0.45 + (humidity / 100) * 0.45}>
            <ellipse cx="385" cy="252" rx="68" ry="12" fill="#F8FAFC" />
            <ellipse cx="422" cy="260" rx="52" ry="9" fill="#FFFFFF" />
          </g>

          {/* 11. Clouds (Condensation, Atmosphère, Précipitation) */}
          {/* Right Condensation Cloud */}
          <g
            opacity={cloudOpacity}
            className={isPlaying ? 'animate-float-slow' : ''}
          >
            <ellipse cx="790" cy="145" rx="62" ry="26" fill="#FFFFFF" />
            <circle cx="758" cy="132" r="28" fill="#FFFFFF" />
            <circle cx="798" cy="122" r="34" fill="#FFFFFF" />
            <circle cx="835" cy="138" r="24" fill="#F8FAFC" />
          </g>

          {/* Center Atmospheric Transport Cloud */}
          <g
            opacity={cloudOpacity * 0.95}
            className={isPlaying ? 'animate-float-slow' : ''}
          >
            <ellipse cx="520" cy="118" rx="74" ry="24" fill="#FFFFFF" />
            <circle cx="485" cy="108" r="26" fill="#FFFFFF" />
            <circle cx="528" cy="100" r="32" fill="#FFFFFF" />
            <circle cx="566" cy="112" r="22" fill="#F1F5F9" />
          </g>

          {/* Left Precipitation Storm Cloud */}
          <g opacity={Math.min(1, cloudOpacity + 0.15)}>
            <ellipse
              cx="295"
              cy="176"
              rx="86"
              ry="28"
              fill={stormIntensity ? '#94A3B8' : '#E2E8F0'}
            />
            <circle
              cx="248"
              cy="160"
              r="30"
              fill={stormIntensity ? '#CBD5E1' : '#F8FAFC'}
            />
            <circle
              cx="295"
              cy="148"
              r="38"
              fill={stormIntensity ? '#94A3B8' : '#F1F5F9'}
            />
            <circle
              cx="345"
              cy="164"
              r="28"
              fill={stormIntensity ? '#CBD5E1' : '#F8FAFC'}
            />
          </g>

          {/* Raindrops & Lightning when humidity >= 55% */}
          {isRaining && (
            <g>
              {[245, 268, 290, 314, 336, 256, 302, 326].map((rx, idx) => (
                <line
                  key={rx}
                  x1={rx}
                  y1={198 + (idx % 3) * 14}
                  x2={rx - 5}
                  y2={212 + (idx % 3) * 14}
                  stroke="#0284C7"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  className={isPlaying ? 'animate-rain-fall' : ''}
                  style={{
                    animationDelay: `${(idx * 0.16).toFixed(2)}s`,
                  }}
                />
              ))}
              {stormIntensity && (
                <path
                  d="M 304 188 L 292 214 L 304 214 L 290 242"
                  fill="none"
                  stroke="#FACC15"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
            </g>
          )}

          {/* 12. Rising Vapor Wisps (Évaporation + Évapotranspiration + Lac) */}
          <g opacity={0.4 + evaporationRate * 0.6}>
            {/* Ocean Evaporation */}
            {[775, 805, 835].map((vx, i) => (
              <path
                key={vx}
                d={`M ${vx} 360 Q ${vx - 8} 335 ${vx} 310 T ${vx} 265`}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeDasharray="6 6"
                className={isPlaying ? 'animate-rise-vapor' : ''}
                style={{ animationDelay: `${i * 0.6}s` }}
              />
            ))}
            {/* Plant Evapotranspiration */}
            {[602, 628].map((vx, i) => (
              <path
                key={vx}
                d={`M ${vx} 300 Q ${vx + 6} 278 ${vx} 256`}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="5 5"
                className={isPlaying ? 'animate-rise-vapor' : ''}
                style={{ animationDelay: `${0.4 + i * 0.7}s` }}
              />
            ))}
            {/* Lake Evaporation */}
            <path
              d="M 432 392 Q 426 372 432 352"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeDasharray="5 5"
              className={isPlaying ? 'animate-rise-vapor' : ''}
            />
          </g>

          {/* 13. Primary Macro Cycle Arrows (matching USGS visual grammar) */}
          {/* Ocean -> Condensation arc */}
          <path
            d="M 885 375 Q 920 245 835 162"
            fill="none"
            stroke="#0284C7"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={isPlaying ? '14 8' : undefined}
            style={isPlaying ? { animationDuration: flowDuration } : undefined}
            className={isPlaying ? 'animate-flow-dash' : ''}
            markerEnd="url(#arrowBlue)"
          />
          {/* Condensation -> Atmosphere -> Mountains arc */}
          <path
            d="M 745 125 Q 555 62 345 108"
            fill="none"
            stroke="#0284C7"
            strokeWidth="6.5"
            strokeLinecap="round"
            strokeDasharray={isPlaying ? '14 8' : undefined}
            style={isPlaying ? { animationDuration: flowDuration } : undefined}
            className={isPlaying ? 'animate-flow-dash' : ''}
            markerEnd="url(#arrowBlue)"
          />
          {/* Atmosphere -> Precipitation -> Peaks */}
          <path
            d="M 318 118 Q 225 182 88 308"
            fill="none"
            stroke="#0284C7"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={isPlaying ? '12 8' : undefined}
            style={isPlaying ? { animationDuration: flowDuration } : undefined}
            className={isPlaying ? 'animate-flow-dash' : ''}
            markerEnd="url(#arrowBlue)"
          />
          {/* Sublimation <-> Desublimation dual arrows */}
          <line
            x1="378"
            y1="176"
            x2="378"
            y2="142"
            stroke="#0369A1"
            strokeWidth="2.5"
            markerEnd="url(#arrowBlue)"
          />
          <line
            x1="394"
            y1="142"
            x2="394"
            y2="176"
            stroke="#0369A1"
            strokeWidth="2.5"
            markerEnd="url(#arrowBlue)"
          />
        </svg>
        </div>

        {/* Fullscreen Toggle Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFullscreen();
          }}
          aria-label={isFullscreen ? 'Quitter le plein écran' : 'Passer en plein écran'}
          className="absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 rounded-lg border border-slate-200/90 bg-white/95 px-3 py-1.5 text-xs font-semibold text-slate-800 shadow-sm hover:bg-white hover:border-sky-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {isFullscreen ? (
            <>
              <Minimize2 className="h-3.5 w-3.5 text-sky-700" aria-hidden="true" />
              <span>Quitter</span>
            </>
          ) : (
            <>
              <Maximize2 className="h-3.5 w-3.5 text-sky-700" aria-hidden="true" />
              <span>Plein écran</span>
            </>
          )}
        </button>

        {/* Interactive Hotspot Markers */}
        {stages.map((stage) => {
          const isMatchFilter = zoneFilter === 'all' || stage.zone === zoneFilter;
          const isActive = activeStageId === stage.id;
          const isHovered = hoveredStageId === stage.id;
          const isDiscovered = discoveredIds.includes(stage.id);
          const isQuizWrong =
            quizMode &&
            quizFeedback &&
            quizFeedback.selectedId === stage.id &&
            !quizFeedback.isCorrect;
          const isQuizRight =
            quizMode &&
            quizFeedback &&
            quizFeedback.selectedId === stage.id &&
            quizFeedback.isCorrect;

          return (
            <button
              key={stage.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectStage(stage.id);
              }}
              onMouseEnter={() => onHoverStage(stage.id)}
              onMouseLeave={() => onHoverStage(null)}
              aria-label={`${stage.shortLabel} — ${stage.zoneLabel}`}
              aria-pressed={isActive}
              style={{
                left: `${stage.x}%`,
                top: `${stage.y}%`,
              }}
              className={`group absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 rounded-lg px-2 py-1 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 cursor-pointer ${
                isActive || isHovered
                  ? 'z-20 scale-105'
                  : 'z-10'
              } ${!isMatchFilter ? 'opacity-25 pointer-events-none' : 'opacity-100'}`}
            >
              {/* Number / Discovery Marker */}
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-mono font-semibold shadow-sm transition-colors ${
                  isQuizRight
                    ? 'bg-emerald-600 text-white ring-2 ring-emerald-200'
                    : isQuizWrong
                    ? 'bg-rose-600 text-white ring-2 ring-rose-200'
                    : isActive
                    ? 'bg-slate-900 text-white ring-2 ring-sky-300'
                    : isDiscovered
                    ? 'bg-sky-600 text-white'
                    : 'bg-white text-slate-900 border border-slate-300 group-hover:border-sky-600 group-hover:text-sky-700'
                }`}
              >
                {isDiscovered && !isActive && !quizMode ? (
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  stage.order
                )}
              </span>

              {/* Clean Stage Label */}
              <span
                className={`hidden sm:inline-block whitespace-nowrap rounded-md px-2 py-0.5 text-[12px] font-semibold leading-tight shadow-sm transition-colors ${
                  isActive
                    ? 'bg-slate-900 text-white'
                    : 'bg-white/92 text-slate-900 border border-slate-200/90 group-hover:bg-white group-hover:border-sky-400'
                }`}
              >
                {stage.shortLabel}
              </span>
            </button>
          );
        })}

        {/* Floating Info-Bulle for Desktop/Tablet (unclipped) */}
        {tooltipStage && (
          <div
            role="dialog"
            aria-label={`Info-bulle : ${tooltipStage.title}`}
            style={getTooltipStyle(tooltipStage)}
            onClick={(e) => e.stopPropagation()}
            className="hidden sm:block absolute w-[min(340px,46%)] rounded-xl border border-slate-200 bg-white/98 p-4 shadow-xl backdrop-blur-sm transition-opacity duration-150"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5 text-[12px] font-medium text-slate-500">
                  <span className="font-mono tabular-nums text-sky-700 font-semibold">
                    Étape {String(tooltipStage.order).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{tooltipStage.zoneLabel}</span>
                </div>
                <h3 className="mt-0.5 text-lg font-bold tracking-tight text-slate-900">
                  {tooltipStage.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onCloseTooltip}
                aria-label="Fermer l’info-bulle"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-2 flex items-center gap-1.5 text-xs font-medium text-sky-700">
              <Droplets className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{tooltipStage.stateChange}</span>
            </div>

            <p className="mt-2.5 text-[14px] leading-relaxed text-slate-700">
              {tooltipStage.explanation}
            </p>

            <div className="mt-3 rounded-lg border border-sky-100 bg-sky-50/75 p-2.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-sky-900">
                <Sparkles className="h-3.5 w-3.5 text-amber-600 shrink-0" aria-hidden="true" />
                <span>Le savais-tu ?</span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-700">
                {tooltipStage.funFact}
              </p>
            </div>

            <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => onStepStage('prev')}
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Précédente</span>
              </button>
              <span className="text-[11px] font-mono tabular-nums text-slate-400">
                {tooltipStage.order} / {stages.length}
              </span>
              <button
                type="button"
                onClick={() => onStepStage('next')}
                className="inline-flex items-center gap-1 rounded-lg bg-sky-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Suivante</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Mobile Info-Bulle Panel (never clipped on narrow screens) */}
      {tooltipStage && (
        <div
          role="dialog"
          aria-label={`Info-bulle : ${tooltipStage.title}`}
          onClick={(e) => e.stopPropagation()}
          className="sm:hidden border-t border-slate-200 bg-white p-4 rounded-b-2xl"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5 text-[12px] font-medium text-slate-500">
                <span className="font-mono tabular-nums text-sky-700 font-semibold">
                  Étape {String(tooltipStage.order).padStart(2, '0')}
                </span>
                <span aria-hidden="true">·</span>
                <span>{tooltipStage.zoneLabel}</span>
              </div>
              <h3 className="mt-0.5 text-base font-bold tracking-tight text-slate-900">
                {tooltipStage.title}
              </h3>
            </div>

            <button
              type="button"
              onClick={onCloseTooltip}
              aria-label="Fermer l’info-bulle"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-sky-700">
            <Droplets className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{tooltipStage.stateChange}</span>
          </div>

          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            {tooltipStage.explanation}
          </p>

          <div className="mt-2.5 rounded-lg border border-sky-100 bg-sky-50/75 p-2.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-sky-900">
              <Sparkles className="h-3.5 w-3.5 text-amber-600 shrink-0" aria-hidden="true" />
              <span>Le savais-tu ?</span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-700">
              {tooltipStage.funFact}
            </p>
          </div>

          <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => onStepStage('prev')}
              className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Précédente</span>
            </button>
            <span className="text-[11px] font-mono tabular-nums text-slate-400">
              {tooltipStage.order} / {stages.length}
            </span>
            <button
              type="button"
              onClick={() => onStepStage('next')}
              className="inline-flex items-center gap-1 rounded-lg bg-sky-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Suivante</span>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

