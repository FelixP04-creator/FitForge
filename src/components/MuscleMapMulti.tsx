import React, { useState } from 'react';
import { MuscleGroup, muscleGroups } from '../data/exercises';

type ViewMode = 'front' | 'back' | 'side-left' | 'side-right';

interface MuscleMapMultiProps {
  activeMuscles: MuscleGroup[];
  onMuscleClick?: (muscle: MuscleGroup) => void;
  highlightedMuscle?: MuscleGroup | null;
  volumeData?: Record<MuscleGroup, number>;
}

const viewLabels: Record<ViewMode, string> = {
  'front': 'Vorderansicht',
  'back': 'Rückenansicht',
  'side-left': 'Linke Seite',
  'side-right': 'Rechte Seite',
};

function MuscleMapMulti({ activeMuscles, onMuscleClick, highlightedMuscle, volumeData }: MuscleMapMultiProps) {
  const [view, setView] = useState<ViewMode>('front');

  const getFill = (id: MuscleGroup) => {
    const info = muscleGroups.find(m => m.id === id);
    if (highlightedMuscle === id) return info?.color ?? '#475569';
    if (activeMuscles.includes(id)) return info?.color ?? '#475569';
    if (volumeData && volumeData[id] && volumeData[id] > 0) return info?.color ?? '#475569';
    return '#334155';
  };

  const getOpacity = (id: MuscleGroup) => {
    if (highlightedMuscle === id) return 1;
    if (volumeData && volumeData[id]) {
      const v = volumeData[id];
      if (v >= 12) return 0.95;
      if (v >= 8) return 0.75;
      if (v >= 4) return 0.55;
      if (v > 0) return 0.35;
    }
    if (activeMuscles.includes(id)) return 0.85;
    return 0.22;
  };

  const getStroke = (id: MuscleGroup) => {
    if (highlightedMuscle === id) return '#ffffff';
    if (activeMuscles.includes(id)) return 'rgba(255,255,255,0.4)';
    return 'rgba(255,255,255,0.08)';
  };

  const musclePathProps = (id: MuscleGroup) => ({
    fill: getFill(id),
    opacity: getOpacity(id),
    stroke: getStroke(id),
    strokeWidth: highlightedMuscle === id ? 1.5 : 0.5,
    onClick: () => onMuscleClick?.(id),
    className: 'cursor-pointer transition-all duration-300 hover:opacity-100',
    style: {
      filter: highlightedMuscle === id
        ? 'drop-shadow(0 0 10px rgba(255,255,255,0.6)) drop-shadow(0 0 20px rgba(255,255,255,0.2))'
        : activeMuscles.includes(id)
        ? 'drop-shadow(0 0 3px rgba(255,255,255,0.15))'
        : undefined,
      transition: 'all 0.3s ease',
    },
  });

  const size = { w: 200, h: 440 };

  return (
    <div className="w-full max-w-[320px] mx-auto">
      {/* View Switcher */}
      <div className="flex gap-1 mb-3 bg-dark-900 rounded-lg p-1">
        {(Object.entries(viewLabels) as [ViewMode, string][]).map(([v, label]) => (
          <button
            key={v}
            onClick={() => setView(v)}
            className={`flex-1 text-xs py-1.5 rounded-md font-medium transition-all duration-200 ${
              view === v ? 'bg-primary-500 text-white shadow-lg' : 'text-dark-400 hover:text-white'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <svg
        viewBox={`0 0 ${size.w} ${size.h}`}
        className="w-full"
        style={{ filter: 'drop-shadow(0 0 30px rgba(239, 68, 68, 0.1))' }}
      >
        {/* Background grid for reference */}
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1e293b" strokeWidth="0.2" />
          </pattern>
        </defs>
        <rect width={size.w} height={size.h} fill="url(#grid)" opacity="0.3" />

        {/* ============================================ */}
        {/* FRONT VIEW */}
        {/* ============================================ */}
        {view === 'front' && (
          <>
            {/* Head */}
            <ellipse cx="100" cy="18" rx="14" ry="18" fill="#1e293b" opacity="0.3" />
            <rect x="91" y="31" width="18" height="15" rx="4" fill="#1e293b" opacity="0.25" />

            {/* Traps (Upper trapezius - visible from front above clavicles) */}
            <path d="M90 42 L82 43 L72 52 L68 62 L72 70 L78 66 L84 56 L92 46Z" {...musclePathProps('traps')} />
            <path d="M110 42 L118 43 L128 52 L132 62 L128 70 L122 66 L116 56 L108 46Z" {...musclePathProps('traps')} />
            <path d="M91 44 L100 40 L109 44 L108 48 L100 50 L92 48Z" {...musclePathProps('traps')} />

            {/* Anterior Delts (front shoulder) */}
            <path d="M80 64 Q72 62 68 68 Q66 76 69 84 Q73 88 78 84 Q80 78 80 70Z" fill={getFill('shoulders')} opacity={highlightedMuscle === 'shoulders' ? 1 : activeMuscles.includes('shoulders') ? 0.85 : 0.35} stroke={getStroke('shoulders')} strokeWidth={highlightedMuscle === 'shoulders' ? 1.5 : 0.5} onClick={() => onMuscleClick?.('shoulders')} className="cursor-pointer transition-all duration-300 hover:opacity-100" />
            <path d="M120 64 Q128 62 132 68 Q134 76 131 84 Q127 88 122 84 Q120 78 120 70Z" fill={getFill('shoulders')} opacity={highlightedMuscle === 'shoulders' ? 1 : activeMuscles.includes('shoulders') ? 0.85 : 0.35} stroke={getStroke('shoulders')} strokeWidth={highlightedMuscle === 'shoulders' ? 1.5 : 0.5} onClick={() => onMuscleClick?.('shoulders')} className="cursor-pointer transition-all duration-300 hover:opacity-100" />

            {/* Lateral Delts (visible from front as bulge on side) */}
            <ellipse cx="64" cy="76" rx="10" ry="14" transform="rotate(-10 64 76)" fill={getFill('shoulders')} opacity={highlightedMuscle === 'shoulders' ? 1 : (activeMuscles.includes('shoulders') ? 0.55 : 0.2)} stroke={getStroke('shoulders')} strokeWidth="0.5" onClick={() => onMuscleClick?.('shoulders')} className="cursor-pointer transition-all duration-300 hover:opacity-100" />
            <ellipse cx="136" cy="76" rx="10" ry="14" transform="rotate(10 136 76)" fill={getFill('shoulders')} opacity={highlightedMuscle === 'shoulders' ? 1 : (activeMuscles.includes('shoulders') ? 0.55 : 0.2)} stroke={getStroke('shoulders')} strokeWidth="0.5" onClick={() => onMuscleClick?.('shoulders')} className="cursor-pointer transition-all duration-300 hover:opacity-100" />

            {/* Chest - Pectoralis Major (upper/clavicular + lower/sternal) */}
            <path d="M75 72 Q68 70 64 80 Q62 90 65 100 Q68 108 74 113 Q80 106 82 96 Q83 88 80 78Z" {...musclePathProps('chest')} />
            <path d="M125 72 Q132 70 136 80 Q138 90 135 100 Q132 108 126 113 Q120 106 118 96 Q117 88 120 78Z" {...musclePathProps('chest')} />
            <path d="M80 78 Q82 72 88 68 Q96 66 100 65 Q104 66 112 68 Q118 72 120 78 Q118 84 113 96 Q106 104 100 105 Q94 104 87 96 Q82 84 80 78Z" {...musclePathProps('chest')} />

            {/* Abs (Rectus Abdominis with 6-pack lines) */}
            <path d="M86 116 Q84 110 86 104 Q88 98 100 97 Q112 98 114 104 Q116 110 114 116 L114 172 Q112 180 110 184 Q100 188 90 184 Q88 180 86 172Z" {...musclePathProps('abs')} />
            {[111, 125, 139, 153, 167].map((y, i) => (
              <line key={`abs-line-${i}`} x1="87" y1={y} x2="113" y2={y} stroke="#0f172a" strokeWidth="0.7" opacity="0.4" />
            ))}
            <line x1="100" y1="102" x2="100" y2="186" stroke="#0f172a" strokeWidth="0.5" opacity="0.3" />

            {/* Obliques */}
            <path d="M86 116 Q82 120 78 128 Q75 142 77 158 Q80 168 84 174 L86 174 Q84 162 84 146 Q84 130 86 116Z" {...musclePathProps('abs')} />
            <path d="M114 116 Q118 120 122 128 Q125 142 123 158 Q120 168 116 174 L114 174 Q116 162 116 146 Q116 130 114 116Z" {...musclePathProps('abs')} />

            {/* Lats (peeking from sides) */}
            <path d="M72 74 Q63 78 58 92 Q56 108 58 124 Q61 138 66 148 L70 142 Q66 130 64 114 Q62 98 66 86Z" {...musclePathProps('back')} />
            <path d="M128 74 Q137 78 142 92 Q144 108 142 124 Q139 138 134 148 L130 142 Q134 130 136 114 Q138 98 134 86Z" {...musclePathProps('back')} />

            {/* Left Arm */}
            <path d="M68 78 Q62 84 60 98 Q58 114 60 126 Q62 134 66 136 Q70 134 70 126 Q70 114 70 98 Q70 86 68 78Z" {...musclePathProps('biceps')} />
            <path d="M76 78 Q80 84 82 98 Q84 114 82 126 Q80 134 78 136 Q74 134 74 126 Q74 114 74 98 Q74 86 76 78Z" {...musclePathProps('triceps')} />
            <path d="M62 136 Q57 143 56 160 Q55 178 57 190 Q59 197 63 198 Q67 197 67 190 Q68 175 68 160 Q68 146 66 136Z" {...musclePathProps('forearms')} />
            <path d="M56 198 Q53 204 53 210 Q53 214 57 216 Q61 216 63 212 Q65 208 65 204 Q64 200 61 198Z" fill="#1e293b" opacity="0.2" />

            {/* Right Arm */}
            <path d="M132 78 Q138 84 140 98 Q142 114 140 126 Q138 134 134 136 Q130 134 130 126 Q130 114 130 98 Q130 86 132 78Z" {...musclePathProps('biceps')} />
            <path d="M124 78 Q120 84 118 98 Q116 114 118 126 Q120 134 122 136 Q126 134 126 126 Q126 114 126 98 Q126 86 124 78Z" {...musclePathProps('triceps')} />
            <path d="M138 136 Q143 143 144 160 Q145 178 143 190 Q141 197 137 198 Q133 197 133 190 Q132 175 132 160 Q132 146 134 136Z" {...musclePathProps('forearms')} />
            <path d="M144 198 Q147 204 147 210 Q147 214 143 216 Q139 216 137 212 Q135 208 135 204 Q136 200 139 198Z" fill="#1e293b" opacity="0.2" />

            {/* Glutes (hip area) */}
            <path d="M80 184 Q76 180 74 192 Q73 200 76 206 Q81 210 88 213 L92 213 L92 202 L90 190 Q88 186 84 184Z" {...musclePathProps('glutes')} />
            <path d="M120 184 Q124 180 126 192 Q127 200 124 206 Q119 210 112 213 L108 213 L108 202 L110 190 Q112 186 116 184Z" {...musclePathProps('glutes')} />
            <path d="M88 213 Q94 217 100 218 Q106 217 112 213 Q108 209 100 208 Q92 209 88 213Z" fill="#334155" opacity="0.15" />

            {/* Left Leg */}
            <path d="M78 212 Q74 220 72 236 Q70 258 71 280 Q72 296 74 304 Q76 310 80 312 Q84 310 86 304 Q88 290 88 268 Q88 246 86 232 Q85 220 82 212Z" {...musclePathProps('quadriceps')} />
            <path d="M78 278 Q79 286 81 296 Q84 306 88 304 Q86 292 85 278Z" fill={getFill('quadriceps')} opacity={getOpacity('quadriceps') * 0.6} />
            <path d="M72 236 Q70 248 69 264 Q68 278 70 292 Q72 304 74 304 Q75 290 75 272 Q75 250 74 236Z" fill={getFill('quadriceps')} opacity={getOpacity('quadriceps') * 0.7} />
            <path d="M86 232 Q88 248 88 268 Q88 288 86 298 L83 298 Q82 283 82 263 Q82 248 84 232Z" fill="#475569" opacity="0.18" />
            <path d="M70 248 Q69 260 68 278 Q67 292 68 300 Q69 306 71 306 Q71 292 71 276 Q71 260 72 248Z" {...musclePathProps('hamstrings')} />
            {/* Left Calf */}
            <path d="M74 314 Q76 312 75 326 Q73 346 72 364 Q71 372 74 374 Q78 374 80 364 Q82 346 82 326 Q81 312 80 314 Q78 316 74 314Z" {...musclePathProps('calves')} />
            <path d="M73 334 Q71 344 72 356 Q74 362 78 362 Q80 354 80 344 Q80 336 78 332Z" fill={getFill('calves')} opacity={getOpacity('calves') * 0.5} />
            <path d="M72 374 Q70 380 70 386 Q70 392 74 393 Q78 393 80 390 Q81 386 80 382 L80 374Z" fill="#1e293b" opacity="0.2" />

            {/* Right Leg */}
            <path d="M122 212 Q126 220 128 236 Q130 258 129 280 Q128 296 126 304 Q124 310 120 312 Q116 310 114 304 Q112 290 112 268 Q112 246 114 232 Q115 220 118 212Z" {...musclePathProps('quadriceps')} />
            <path d="M122 278 Q121 286 119 296 Q116 306 112 304 Q114 292 115 278Z" fill={getFill('quadriceps')} opacity={getOpacity('quadriceps') * 0.6} />
            <path d="M128 236 Q130 248 131 264 Q132 278 130 292 Q128 304 126 304 Q125 290 125 272 Q125 250 126 236Z" fill={getFill('quadriceps')} opacity={getOpacity('quadriceps') * 0.7} />
            <path d="M114 232 Q112 248 112 268 Q112 288 114 298 L117 298 Q118 283 118 263 Q118 248 116 232Z" fill="#475569" opacity="0.18" />
            <path d="M130 248 Q131 260 132 278 Q133 292 132 300 Q131 306 129 306 Q129 292 129 276 Q129 260 128 248Z" {...musclePathProps('hamstrings')} />
            {/* Right Calf */}
            <path d="M126 314 Q124 312 125 326 Q127 346 128 364 Q129 372 126 374 Q122 374 120 364 Q118 346 Q118 326 Q119 312 120 314 Q122 316 126 314Z" {...musclePathProps('calves')} />
            <path d="M127 334 Q129 344 128 356 Q126 362 122 362 Q120 354 Q120 344 Q120 336 122 332Z" fill={getFill('calves')} opacity={getOpacity('calves') * 0.5} />
            <path d="M128 374 Q130 380 130 386 Q130 392 126 393 Q122 393 120 390 Q119 386 120 382 L120 374Z" fill="#1e293b" opacity="0.2" />
          </>
        )}

        {/* ============================================ */}
        {/* BACK VIEW */}
        {/* ============================================ */}
        {view === 'back' && (
          <>
            {/* Head */}
            <ellipse cx="100" cy="18" rx="14" ry="18" fill="#1e293b" opacity="0.3" />

            {/* Traps - large diamond shape on upper back */}
            <path d="M100 38 L82 46 Q72 52 64 65 Q56 82 56 100 Q56 108 60 112 L68 108 Q64 95 68 80 Q74 62 88 50 L100 42 L112 50 Q126 62 132 80 Q136 95 132 108 L140 112 Q144 108 144 100 Q144 82 136 65 Q128 52 118 46Z" {...musclePathProps('traps')} />

            {/* Rear Delts (posterior shoulder) */}
            <ellipse cx="63" cy="78" rx="12" ry="10" transform="rotate(-20 63 78)" fill={getFill('shoulders')} opacity={highlightedMuscle === 'shoulders' ? 1 : (activeMuscles.includes('shoulders') ? 0.85 : 0.3)} stroke={getStroke('shoulders')} strokeWidth={highlightedMuscle === 'shoulders' ? 1.5 : 0.5} onClick={() => onMuscleClick?.('shoulders')} className="cursor-pointer transition-all duration-300 hover:opacity-100" />
            <ellipse cx="137" cy="78" rx="12" ry="10" transform="rotate(20 137 78)" fill={getFill('shoulders')} opacity={highlightedMuscle === 'shoulders' ? 1 : (activeMuscles.includes('shoulders') ? 0.85 : 0.3)} stroke={getStroke('shoulders')} strokeWidth={highlightedMuscle === 'shoulders' ? 1.5 : 0.5} onClick={() => onMuscleClick?.('shoulders')} className="cursor-pointer transition-all duration-300 hover:opacity-100" />

            {/* Infraspinatus / Teres Minor (rotator cuff area - visible from back) */}
            <ellipse cx="64" cy="90" rx="8" ry="10" fill={getFill('shoulders')} opacity={highlightedMuscle === 'shoulders' ? 1 : (activeMuscles.includes('shoulders') ? 0.5 : 0.18)} stroke={getStroke('shoulders')} strokeWidth="0.5" />
            <ellipse cx="136" cy="90" rx="8" ry="10" fill={getFill('shoulders')} opacity={highlightedMuscle === 'shoulders' ? 1 : (activeMuscles.includes('shoulders') ? 0.5 : 0.18)} stroke={getStroke('shoulders')} strokeWidth="0.5" />

            {/* Lats (V-taper - large back muscles) */}
            <path d="M60 80 Q52 90 48 108 Q44 130 46 155 Q48 172 53 185 Q56 188 60 185 Q58 168 56 150 Q54 125 58 105 Q62 90 68 82Z" {...musclePathProps('back')} />
            <path d="M140 80 Q148 90 152 108 Q156 130 154 155 Q152 172 147 185 Q144 188 140 185 Q142 168 144 150 Q146 125 142 105 Q138 90 132 82Z" {...musclePathProps('back')} />
            {/* Middle back / rhomboids */}
            <path d="M68 82 Q64 86 62 96 Q64 106 70 112 Q76 116 82 118 L88 116 Q82 110 76 100 Q70 90 68 82Z" fill={getFill('back')} opacity={getOpacity('back') * 0.8} stroke={getStroke('back')} strokeWidth="0.5" />
            <path d="M132 82 Q136 86 138 96 Q136 106 130 112 Q124 116 118 118 L112 116 Q118 110 124 100 Q130 90 132 82Z" fill={getFill('back')} opacity={getOpacity('back') * 0.8} stroke={getStroke('back')} strokeWidth="0.5" />

            {/* Erector Spinae (two columns along spine) */}
            <path d="M95 82 Q90 100 88 130 Q86 160 88 185 Q90 195 93 198 Q96 195 98 185 Q100 160 98 130 Q96 100 95 82Z" fill="#475569" opacity="0.35" />
            <path d="M105 82 Q110 100 112 130 Q114 160 112 185 Q110 195 107 198 Q104 195 102 185 Q100 160 102 130 Q104 100 105 82Z" fill="#475569" opacity="0.35" />

            {/* Glutes (from back) */}
            <path d="M80 190 Q74 186 70 200 Q67 215 70 228 Q75 236 88 238 L92 236 L95 215 Q95 200 90 190Z" {...musclePathProps('glutes')} />
            <path d="M120 190 Q126 186 130 200 Q133 215 130 228 Q125 236 112 238 L108 236 L105 215 Q105 200 110 190Z" {...musclePathProps('glutes')} />

            {/* Hamstrings (from back) */}
            <path d="M78 238 Q76 250 75 270 Q74 290 76 310 Q78 318 82 320 Q86 318 88 310 Q89 290 88 270 Q87 250 86 238Z" {...musclePathProps('hamstrings')} />
            <path d="M122 238 Q124 250 125 270 Q126 290 124 310 Q122 318 118 320 Q114 318 112 310 Q111 290 112 270 Q113 250 114 238Z" {...musclePathProps('hamstrings')} />

            {/* Calves (from back) */}
            <path d="M74 322 Q72 318 73 340 Q75 360 74 378 Q73 386 76 388 Q80 388 82 378 Q84 360 84 340 Q85 318 82 322Z" {...musclePathProps('calves')} />
            <path d="M126 322 Q128 318 127 340 Q125 360 126 378 Q127 386 124 388 Q120 388 118 378 Q116 360 Q116 340 Q115 318 118 322Z" {...musclePathProps('calves')} />

            {/* Triceps (visible from back - long head) */}
            <path d="M62 80 Q58 90 56 108 Q55 125 57 138 Q60 145 64 145 Q66 142 65 130 Q64 112 64 96 Q63 88 62 80Z" {...musclePathProps('triceps')} />
            <path d="M138 80 Q142 90 144 108 Q145 125 143 138 Q140 145 136 145 Q134 142 135 130 Q136 112 136 96 Q137 88 138 80Z" {...musclePathProps('triceps')} />

            {/* Rear forearm */}
            <path d="M60 145 Q56 155 55 172 Q54 190 57 200 Q60 206 64 206 Q66 202 65 190 Q64 170 64 158 Q63 150 62 145Z" fill={getFill('forearms')} opacity={getOpacity('forearms')} stroke={getStroke('forearms')} strokeWidth="0.5" />
            <path d="M140 145 Q144 155 145 172 Q146 190 143 200 Q140 206 136 206 Q134 202 135 190 Q136 170 Q136 158 Q137 150 138 145Z" fill={getFill('forearms')} opacity={getOpacity('forearms')} stroke={getStroke('forearms')} strokeWidth="0.5" />
          </>
        )}

        {/* ============================================ */}
        {/* SIDE VIEW (LEFT) */}
        {/* ============================================ */}
        {(view === 'side-left' || view === 'side-right') && (
          <>
            {view === 'side-left' ? (
              <>
                {/* Head */}
                <ellipse cx="100" cy="20" rx="14" ry="18" fill="#1e293b" opacity="0.3" />

                {/* Traps */}
                <path d="M98 38 L92 40 L82 50 L78 62 L80 70 L86 66 L94 50Z" {...musclePathProps('traps')} />

                {/* Anterior Delt */}
                <path d="M96 62 Q88 60 84 66 Q82 74 86 84 Q90 88 94 84 Q96 76 96 68Z" fill={getFill('shoulders')} opacity={highlightedMuscle === 'shoulders' ? 1 : (activeMuscles.includes('shoulders') ? 0.85 : 0.35)} stroke={getStroke('shoulders')} strokeWidth={highlightedMuscle === 'shoulders' ? 1.5 : 0.5} />
                {/* Lateral Delt */}
                <ellipse cx="80" cy="78" rx="14" ry="16" fill={getFill('shoulders')} opacity={highlightedMuscle === 'shoulders' ? 1 : (activeMuscles.includes('shoulders') ? 0.65 : 0.22)} stroke={getStroke('shoulders')} strokeWidth="0.5" />
                {/* Rear Delt */}
                <ellipse cx="88" cy="92" rx="8" ry="9" fill={getFill('shoulders')} opacity={highlightedMuscle === 'shoulders' ? 1 : (activeMuscles.includes('shoulders') ? 0.5 : 0.18)} stroke={getStroke('shoulders')} strokeWidth="0.5" />

                {/* Chest (side view) */}
                <path d="M96 68 Q90 66 86 76 Q84 88 86 100 Q89 108 94 110 Q96 104 96 92 Q97 80 96 68Z" {...musclePathProps('chest')} />

                {/* Biceps (side view) */}
                <path d="M98 68 Q92 72 88 88 Q86 106 88 122 Q90 132 94 134 Q98 132 98 120 Q98 104 98 90 Q98 78 98 68Z" {...musclePathProps('biceps')} />
                {/* Triceps (side view - behind biceps) */}
                <path d="M84 70 Q80 78 78 94 Q77 110 78 126 Q80 134 82 136 Q86 134 86 124 Q86 108 86 94 Q86 80 84 70Z" {...musclePathProps('triceps')} />

                {/* Forearm */}
                <path d="M88 134 Q84 142 82 158 Q81 176 83 188 Q85 194 89 195 Q93 194 94 188 Q95 176 95 158 Q94 142 92 134Z" {...musclePathProps('forearms')} />

                {/* Abs (side view - obliques visible) */}
                <path d="M92 112 Q88 110 84 120 Q80 138 82 160 Q85 172 90 176 Q92 168 92 150 Q92 128 92 112Z" {...musclePathProps('abs')} />

                {/* Back / Lats (side view) */}
                <path d="M80 80 Q74 86 70 100 Q68 118 70 140 Q73 158 76 168 Q80 162 78 142 Q76 120 78 102 Q80 90 80 80Z" {...musclePathProps('back')} />

                {/* Glutes (side view) */}
                <path d="M88 176 Q82 174 78 186 Q76 200 80 212 Q84 218 92 220 Q96 212 96 200 Q95 188 90 180Z" {...musclePathProps('glutes')} />

                {/* Quadriceps (side view) */}
                <path d="M92 220 Q90 230 88 250 Q86 274 87 296 Q88 308 90 312 Q94 316 96 308 Q98 292 98 270 Q98 250 96 234 Q95 226 92 220Z" {...musclePathProps('quadriceps')} />

                {/* Hamstrings (side view - back of leg) */}
                <path d="M84 218 Q80 228 78 248 Q76 270 77 290 Q78 306 80 312 Q84 316 86 308 Q88 290 88 270 Q88 248 86 234Z" {...musclePathProps('hamstrings')} />

                {/* Calves (side view) */}
                <path d="M84 316 Q82 312 84 338 Q86 358 84 376 Q83 384 86 386 Q90 386 92 376 Q94 358 94 338 Q92 312 90 316Z" {...musclePathProps('calves')} />
              </>
            ) : (
              <>
                {/* RIGHT SIDE - mirrored */}
                <ellipse cx="100" cy="20" rx="14" ry="18" fill="#1e293b" opacity="0.3" />

                <path d="M102 38 L108 40 L118 50 L122 62 L120 70 L114 66 L106 50Z" {...musclePathProps('traps')} />

                <path d="M104 62 Q112 60 116 66 Q118 74 114 84 Q110 88 106 84 Q104 76 104 68Z" fill={getFill('shoulders')} opacity={highlightedMuscle === 'shoulders' ? 1 : (activeMuscles.includes('shoulders') ? 0.85 : 0.35)} stroke={getStroke('shoulders')} strokeWidth={highlightedMuscle === 'shoulders' ? 1.5 : 0.5} />
                <ellipse cx="120" cy="78" rx="14" ry="16" fill={getFill('shoulders')} opacity={highlightedMuscle === 'shoulders' ? 1 : (activeMuscles.includes('shoulders') ? 0.65 : 0.22)} stroke={getStroke('shoulders')} strokeWidth="0.5" />
                <ellipse cx="112" cy="92" rx="8" ry="9" fill={getFill('shoulders')} opacity={highlightedMuscle === 'shoulders' ? 1 : (activeMuscles.includes('shoulders') ? 0.5 : 0.18)} stroke={getStroke('shoulders')} strokeWidth="0.5" />

                <path d="M104 68 Q110 66 114 76 Q116 88 114 100 Q111 108 106 110 Q104 104 104 92 Q103 80 104 68Z" {...musclePathProps('chest')} />

                <path d="M102 68 Q108 72 112 88 Q114 106 112 122 Q110 132 106 134 Q102 132 102 120 Q102 104 102 90 Q102 78 102 68Z" {...musclePathProps('biceps')} />
                <path d="M116 70 Q120 78 122 94 Q123 110 122 126 Q120 134 118 136 Q114 134 114 124 Q114 108 114 94 Q114 80 116 70Z" {...musclePathProps('triceps')} />

                <path d="M112 134 Q116 142 118 158 Q119 176 117 188 Q115 194 111 195 Q107 194 106 188 Q105 176 105 158 Q106 142 108 134Z" {...musclePathProps('forearms')} />

                <path d="M108 112 Q112 110 116 120 Q120 138 118 160 Q115 172 110 176 Q108 168 108 150 Q108 128 108 112Z" {...musclePathProps('abs')} />

                <path d="M120 80 Q126 86 130 100 Q132 118 130 140 Q127 158 124 168 Q120 162 122 142 Q124 120 122 102 Q120 90 120 80Z" {...musclePathProps('back')} />

                <path d="M112 176 Q118 174 122 186 Q124 200 120 212 Q116 218 108 220 Q104 212 104 200 Q105 188 110 180Z" {...musclePathProps('glutes')} />

                <path d="M108 220 Q110 230 112 250 Q114 274 113 296 Q112 308 110 312 Q106 316 104 308 Q102 292 102 270 Q102 250 104 234 Q105 226 108 220Z" {...musclePathProps('quadriceps')} />

                <path d="M116 218 Q120 228 122 248 Q124 270 123 290 Q122 306 120 312 Q116 316 114 308 Q112 290 112 270 Q112 248 114 234Z" {...musclePathProps('hamstrings')} />

                <path d="M116 316 Q118 312 116 338 Q114 358 116 376 Q117 384 114 386 Q110 386 108 376 Q106 358 Q106 338 Q108 312 110 316Z" {...musclePathProps('calves')} />
              </>
            )}
          </>
        )}

        {/* Muscle label overlay */}
        {highlightedMuscle && (() => {
          const info = muscleGroups.find(m => m.id === highlightedMuscle);
          return (
            <g style={{ pointerEvents: 'none' }}>
              <rect x={35} y={size.h - 25} width={130} height={18} rx={4} fill="#0f172a" fillOpacity="0.9" stroke={info?.color ?? '#fff'} strokeWidth="0.5" />
              <text x="100" y={size.h - 12} textAnchor="middle" fill={info?.color ?? '#fff'} fontSize="9" fontWeight="bold" fontFamily="Inter, sans-serif">
                {info?.name.toUpperCase()}
              </text>
            </g>
          );
        })()}
      </svg>

      {/* Legend */}
      <div className="flex flex-wrap gap-2 mt-3 justify-center">
        {muscleGroups.map(mg => (
          <button
            key={mg.id}
            onClick={() => onMuscleClick?.(mg.id)}
            className="text-xs px-2 py-1 rounded-full transition-all duration-200"
            style={{
              backgroundColor: highlightedMuscle === mg.id ? mg.color : `${mg.color}20`,
              color: mg.color,
              border: `1px solid ${mg.color}40`,
              transform: highlightedMuscle === mg.id ? 'scale(1.1)' : 'scale(1)',
            }}
          >
            {mg.name}
          </button>
        ))}
      </div>
    </div>
  );
}

export default MuscleMapMulti;
