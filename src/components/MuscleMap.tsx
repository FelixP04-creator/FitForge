import React from 'react';
import { MuscleGroup, muscleGroups } from '../data/exercises';

interface MuscleMapProps {
  activeMuscles: MuscleGroup[];
  onMuscleClick?: (muscle: MuscleGroup) => void;
  highlightedMuscle?: MuscleGroup | null;
}

function MuscleMap({ activeMuscles, onMuscleClick, highlightedMuscle }: MuscleMapProps) {
  const getFill = (id: MuscleGroup) => {
    const info = muscleGroups.find(m => m.id === id);
    if (highlightedMuscle === id) return info?.color ?? '#475569';
    if (activeMuscles.includes(id)) return info?.color ?? '#475569';
    return '#334155';
  };

  const getOpacity = (id: MuscleGroup) => {
    if (highlightedMuscle === id) return 1;
    if (activeMuscles.includes(id)) return 0.85;
    return 0.25;
  };

  const getStroke = (id: MuscleGroup) => {
    if (highlightedMuscle === id) return '#ffffff';
    if (activeMuscles.includes(id)) return 'rgba(255,255,255,0.3)';
    return 'none';
  };

  const musclePathProps = (id: MuscleGroup) => ({
    fill: getFill(id),
    opacity: getOpacity(id),
    stroke: getStroke(id),
    strokeWidth: highlightedMuscle === id ? 1.2 : activeMuscles.includes(id) ? 0.6 : 0,
    onClick: () => onMuscleClick?.(id),
    className: 'cursor-pointer transition-all duration-300 hover:opacity-100',
    style: {
      filter: highlightedMuscle === id
        ? 'drop-shadow(0 0 8px rgba(255,255,255,0.5))'
        : activeMuscles.includes(id)
        ? 'drop-shadow(0 0 4px rgba(255,255,255,0.2))'
        : undefined,
    },
  });

  return (
    <svg
      viewBox="0 0 200 400"
      className="w-full max-w-[280px] mx-auto"
      style={{ filter: 'drop-shadow(0 0 20px rgba(239, 68, 68, 0.15))' }}
    >
      {/* ============================================ */}
      {/* HEAD & NECK                                  */}
      {/* ============================================ */}
      {/* Skull outline */}
      <ellipse cx="100" cy="18" rx="13" ry="17" fill="#1e293b" opacity="0.35" />

      {/* Neck */}
      <rect x="92" y="30" width="16" height="14" rx="3" fill="#334155" opacity="0.25" />

      {/* ============================================ */}
      {/* TRAPS (Trapezius) — connects neck to shoulders */}
      {/* ============================================ */}
      <path
        d="M93 42 L85 42 L70 55 L68 68 L72 76 L78 71 L84 58 L92 48Z"
        {...musclePathProps('traps')}
      />
      <path
        d="M107 42 L115 42 L130 55 L132 68 L128 76 L122 71 L116 58 L108 48Z"
        {...musclePathProps('traps')}
      />
      {/* Center trapezius connecting both sides */}
      <path
        d="M93 42 L100 40 L107 42 L108 48 L100 52 L92 48Z"
        {...musclePathProps('traps')}
      />

      {/* ============================================ */}
      {/* SHOULDERS (Deltoids) — rounded caps */}
      {/* ============================================ */}
      {/* Left deltoid */}
      <path
        d="M78 68 Q64 65 60 78 Q58 88 62 96 Q68 100 74 96 Q78 88 78 78Z"
        {...musclePathProps('shoulders')}
      />
      {/* Right deltoid */}
      <path
        d="M122 68 Q136 65 140 78 Q142 88 138 96 Q132 100 126 96 Q122 88 122 78Z"
        {...musclePathProps('shoulders')}
      />

      {/* ============================================ */}
      {/* CHEST (Pectoralis) — anatomical shape */}
      {/* ============================================ */}
      {/* Left pec */}
      <path
        d="M76 73 Q72 70 68 76 Q62 86 64 98 Q66 108 74 115 Q80 108 82 98 Q83 88 80 78Z"
        {...musclePathProps('chest')}
      />
      {/* Right pec */}
      <path
        d="M124 73 Q128 70 132 76 Q138 86 136 98 Q134 108 126 115 Q120 108 118 98 Q117 88 120 78Z"
        {...musclePathProps('chest')}
      />
      {/* Center chest connection (sternum) */}
      <path
        d="M80 78 Q82 72 86 70 Q94 68 100 67 Q106 68 114 70 Q118 72 120 78 Q118 84 114 95 Q100 102 86 95 Q82 84 80 78Z"
        {...musclePathProps('chest')}
      />

      {/* ============================================ */}
      {/* ABS (Rectus Abdominis + Obliques) */}
      {/* ============================================ */}
      {/* Main rectus abdominis */}
      <path
        d="M86 118 Q84 113 86 105 Q88 100 100 99 Q112 100 114 105 Q116 113 114 118
           L114 172 Q112 178 110 182 Q100 186 90 182 Q88 178 86 172Z"
        {...musclePathProps('abs')}
      />
      {/* Tendinous intersections (six-pack lines) */}
      {[112, 125, 138, 151, 164].map((y, i) => (
        <line key={`ti-${i}`} x1="87" y1={y} x2="113" y2={y} stroke="#0f172a" strokeWidth="0.6" opacity="0.35" />
      ))}
      {/* Linea alba (vertical center line) */}
      <line x1="100" y1="104" x2="100" y2="184" stroke="#0f172a" strokeWidth="0.5" opacity="0.3" />

      {/* Left obliques */}
      <path
        d="M86 118 Q82 120 78 128 Q76 140 78 156 Q80 166 84 172 L86 172 Q84 160 84 146 Q84 132 86 118Z"
        {...musclePathProps('abs')}
      />
      {/* Right obliques */}
      <path
        d="M114 118 Q118 120 122 128 Q124 140 122 156 Q120 166 116 172 L114 172 Q116 160 116 146 Q116 132 114 118Z"
        {...musclePathProps('abs')}
      />

      {/* ============================================ */}
      {/* BACK (Lats / Erector Spinae — visible from front) */}
      {/* ============================================ */}
      {/* Left lat — peeking from behind the arm */}
      <path
        d="M70 75 Q64 78 60 90 Q58 105 60 120 Q62 135 66 145 L70 140 Q66 128 64 115 Q63 98 66 86Z"
        {...musclePathProps('back')}
      />
      {/* Right lat */}
      <path
        d="M130 75 Q136 78 140 90 Q142 105 140 120 Q138 135 134 145 L130 140 Q134 128 136 115 Q137 98 134 86Z"
        {...musclePathProps('back')}
      />
      {/* Erector spinae strip */}
      <path
        d="M93 178 L93 172 Q92 160 91 145 Q90 130 90 120 Q94 115 100 112 Q106 115 110 120 Q110 130 109 145 Q108 160 107 172 L107 178Z"
        fill="#334155"
        opacity="0.15"
      />

      {/* ============================================ */}
      {/* LEFT ARM: Biceps + Triceps + Forearm */}
      {/* ============================================ */}
      {/* Left biceps (front) */}
      <path
        d="M66 78 Q60 84 58 96 Q56 110 58 120 Q60 128 64 130 Q68 128 68 120 Q68 108 68 96 Q68 86 66 78Z"
        {...musclePathProps('biceps')}
      />
      {/* Left triceps (outer side, subtly visible) */}
      <path
        d="M74 78 Q78 84 80 96 Q82 110 80 120 Q78 128 76 130 Q72 128 72 120 Q72 108 72 96 Q72 86 74 78Z"
        {...musclePathProps('triceps')}
      />
      {/* Left forearm */}
      <path
        d="M60 130 Q56 136 55 152 Q54 168 56 178 Q58 184 62 185 Q66 184 66 178 Q67 168 67 152 Q66 136 64 130Z"
        {...musclePathProps('forearms')}
      />
      {/* Left hand */}
      <path
        d="M55 185 Q52 190 52 196 Q52 200 56 202 Q60 202 62 198 Q64 194 64 190 Q63 186 60 185Z"
        fill="#1e293b" opacity="0.2"
      />

      {/* ============================================ */}
      {/* RIGHT ARM: Biceps + Triceps + Forearm */}
      {/* ============================================ */}
      {/* Right biceps (front) */}
      <path
        d="M134 78 Q140 84 142 96 Q144 110 142 120 Q140 128 136 130 Q132 128 132 120 Q132 108 132 96 Q132 86 134 78Z"
        {...musclePathProps('biceps')}
      />
      {/* Right triceps (outer side) */}
      <path
        d="M126 78 Q122 84 120 96 Q118 110 120 120 Q122 128 124 130 Q128 128 128 120 Q128 108 128 96 Q128 86 126 78Z"
        {...musclePathProps('triceps')}
      />
      {/* Right forearm */}
      <path
        d="M140 130 Q144 136 145 152 Q146 168 144 178 Q142 184 138 185 Q134 184 134 178 Q133 168 133 152 Q134 136 136 130Z"
        {...musclePathProps('forearms')}
      />
      {/* Right hand */}
      <path
        d="M145 185 Q148 190 148 196 Q148 200 144 202 Q140 202 138 198 Q136 194 136 190 Q137 186 140 185Z"
        fill="#1e293b" opacity="0.2"
      />

      {/* ============================================ */}
      {/* GLUTES — visible from front as hip area */}
      {/* ============================================ */}
      <path
        d="M82 182 Q78 178 76 188 Q75 196 78 202 Q82 206 88 208 L92 208 L92 198 L90 188 Q88 184 84 182Z"
        {...musclePathProps('glutes')}
      />
      <path
        d="M118 182 Q122 178 124 188 Q125 196 122 202 Q118 206 112 208 L108 208 L108 198 L110 188 Q112 184 116 182Z"
        {...musclePathProps('glutes')}
      />
      {/* Gluteal area fill */}
      <path
        d="M88 208 Q94 212 100 213 Q106 212 112 208 Q108 204 100 203 Q92 204 88 208Z"
        fill="#334155" opacity="0.15"
      />

      {/* ============================================ */}
      {/* LEFT LEG: Quadriceps + Hamstrings + Calves */}
      {/* ============================================ */}
      {/* Left quadriceps — main front thigh */}
      <path
        d="M80 208 Q76 215 74 230 Q72 250 73 272 Q74 288 76 296 Q78 302 82 304 Q86 304 88 296 Q90 282 90 260 Q89 240 88 225 Q87 215 84 208Z"
        {...musclePathProps('quadriceps')}
      />
      {/* Left vastus medialis (teardrop) */}
      <path
        d="M80 270 Q80 278 82 288 Q86 298 90 296 Q88 284 87 270Z"
        fill={getFill('quadriceps')}
        opacity={getOpacity('quadriceps') * 0.7}
      />
      {/* Left vastus lateralis (outer thigh) */}
      <path
        d="M74 230 Q72 240 71 258 Q70 270 72 285 Q74 296 76 296 Q77 282 77 262 Q77 240 76 230Z"
        fill={getFill('quadriceps')}
        opacity={getOpacity('quadriceps') * 0.9}
      />
      {/* Left adductors (inner thigh) */}
      <path
        d="M88 225 Q90 240 90 260 Q90 280 88 290 L85 290 Q84 275 84 255 Q84 240 86 225Z"
        fill="#475569"
        opacity="0.2"
      />
      {/* Left hamstrings (inner/posterior thigh, visible from front) */}
      <path
        d="M71 240 Q70 252 69 268 Q68 280 69 290 Q70 296 72 296 Q72 282 72 268 Q72 252 73 240Z"
        {...musclePathProps('hamstrings')}
      />
      {/* Left calves */}
      <path
        d="M76 298 Q78 296 77 310 Q75 330 74 348 Q73 356 76 358 Q80 358 82 348 Q84 330 84 310 Q83 296 82 298 Q80 300 76 298Z"
        {...musclePathProps('calves')}
      />
      {/* Left calf gastrocnemius bulge */}
      <path
        d="M75 318 Q73 328 74 340 Q76 346 80 346 Q82 338 82 328 Q82 320 80 316Z"
        fill={getFill('calves')}
        opacity={getOpacity('calves') * 0.6}
      />
      {/* Left foot */}
      <path
        d="M74 358 Q72 364 72 370 Q72 374 76 375 Q80 375 82 372 Q83 368 82 364 L82 358Z"
        fill="#1e293b" opacity="0.2"
      />

      {/* ============================================ */}
      {/* RIGHT LEG: Quadriceps + Hamstrings + Calves */}
      {/* ============================================ */}
      {/* Right quadriceps */}
      <path
        d="M120 208 Q124 215 126 230 Q128 250 127 272 Q126 288 124 296 Q122 302 118 304 Q114 304 112 296 Q110 282 110 260 Q111 240 112 225 Q113 215 116 208Z"
        {...musclePathProps('quadriceps')}
      />
      {/* Right vastus medialis (teardrop) */}
      <path
        d="M120 270 Q120 278 118 288 Q114 298 110 296 Q112 284 113 270Z"
        fill={getFill('quadriceps')}
        opacity={getOpacity('quadriceps') * 0.7}
      />
      {/* Right vastus lateralis */}
      <path
        d="M126 230 Q128 240 129 258 Q130 270 128 285 Q126 296 124 296 Q123 282 123 262 Q123 240 124 230Z"
        fill={getFill('quadriceps')}
        opacity={getOpacity('quadriceps') * 0.9}
      />
      {/* Right adductors */}
      <path
        d="M112 225 Q110 240 110 260 Q110 280 112 290 L115 290 Q116 275 116 255 Q116 240 114 225Z"
        fill="#475569"
        opacity="0.2"
      />
      {/* Right hamstrings */}
      <path
        d="M129 240 Q130 252 131 268 Q132 280 131 290 Q130 296 128 296 Q128 282 128 268 Q128 252 127 240Z"
        {...musclePathProps('hamstrings')}
      />
      {/* Right calves */}
      <path
        d="M124 298 Q122 296 123 310 Q125 330 126 348 Q127 356 124 358 Q120 358 118 348 Q116 330 Q116 310 Q117 296 118 298 Q120 300 124 298Z"
        {...musclePathProps('calves')}
      />
      {/* Right calf gastrocnemius bulge */}
      <path
        d="M125 318 Q127 328 126 340 Q124 346 120 346 Q118 338 Q118 328 Q118 320 120 316Z"
        fill={getFill('calves')}
        opacity={getOpacity('calves') * 0.6}
      />
      {/* Right foot */}
      <path
        d="M126 358 Q128 364 128 370 Q128 374 124 375 Q120 375 118 372 Q117 368 118 364 L118 358Z"
        fill="#1e293b" opacity="0.2"
      />

      {/* ============================================ */}
      {/* OVERLAY LABELS (shown when muscle highlighted) */}
      {/* ============================================ */}
      {highlightedMuscle && (() => {
        const info = muscleGroups.find(m => m.id === highlightedMuscle);
        return (
          <text
            x="100"
            y="395"
            textAnchor="middle"
            fill={info?.color ?? '#fff'}
            fontSize="8"
            fontWeight="bold"
            style={{ pointerEvents: 'none' }}
          >
            {info?.name.toUpperCase()}
          </text>
        );
      })()}
    </svg>
  );
}

export default MuscleMap;
