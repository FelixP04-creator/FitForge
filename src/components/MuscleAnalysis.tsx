import React, { useMemo } from 'react';
import { MuscleGroup, muscleGroups, exercises } from '../data/exercises';
import { WorkoutDay } from '../data/plans';
import MuscleMapMulti from './MuscleMapMulti';

interface MuscleAnalysisProps {
  weekPlan: WorkoutDay[];
  onMuscleClick?: (muscle: MuscleGroup) => void;
}

interface MuscleReport {
  muscle: MuscleGroup;
  name: string;
  color: string;
  weeklySets: number;
  exerciseCount: number;
  status: 'optimal' | 'sufficient' | 'under' | 'untrained';
}

function MuscleAnalysis({ weekPlan, onMuscleClick }: MuscleAnalysisProps) {
  const report = useMemo((): MuscleReport[] => {
    const map = new Map<MuscleGroup, { sets: number; exercises: Set<string> }>();

    muscleGroups.forEach(mg => {
      map.set(mg.id, { sets: 0, exercises: new Set() });
    });

    weekPlan.forEach(day => {
      day.exercises.forEach(ex => {
        const exercise = exercises.find(e => e.id === ex.exerciseId);
        if (!exercise) return;
        const entry = map.get(exercise.muscleGroup)!;
        entry.sets += ex.sets;
        entry.exercises.add(exercise.id);
      });
    });

    return muscleGroups.map(mg => {
      const entry = map.get(mg.id)!;
      let status: MuscleReport['status'];
      if (entry.sets >= 12) status = 'optimal';
      else if (entry.sets >= 8) status = 'sufficient';
      else if (entry.sets >= 1) status = 'under';
      else status = 'untrained';

      return {
        muscle: mg.id,
        name: mg.name,
        color: mg.color,
        weeklySets: entry.sets,
        exerciseCount: entry.exercises.size,
        status,
      };
    });
  }, [weekPlan]);

  const volumeData = useMemo(() => {
    const data: Record<MuscleGroup, number> = {} as any;
    report.forEach(r => { data[r.muscle] = r.weeklySets; });
    return data;
  }, [report]);

  const totalSets = report.reduce((sum, r) => sum + r.weeklySets, 0);
  const trainedMuscles = report.filter(r => r.status !== 'untrained').length;
  const optimalMuscles = report.filter(r => r.status === 'optimal').length;
  const underMuscles = report.filter(r => r.status === 'under' || r.status === 'untrained').length;

  const statusLabels = {
    optimal: 'Optimal (12+ Sätze)',
    sufficient: 'Ausreichend (8-11)',
    under: 'Zu wenig (1-7)',
    untrained: 'Nicht trainiert',
  };

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3 rounded-xl bg-dark-800 border border-dark-700 text-center">
          <p className="text-2xl font-bold text-white">{totalSets}</p>
          <p className="text-xs text-dark-400">Wöchentliche Sätze</p>
        </div>
        <div className="p-3 rounded-xl bg-dark-800 border border-dark-700 text-center">
          <p className="text-2xl font-bold text-green-400">{trainedMuscles}/12</p>
          <p className="text-xs text-dark-400">Muskelgruppen trainiert</p>
        </div>
        <div className="p-3 rounded-xl bg-dark-800 border border-dark-700 text-center">
          <p className="text-2xl font-bold text-primary-400">{optimalMuscles}</p>
          <p className="text-xs text-dark-400">Optimal versorgt</p>
        </div>
        <div className="p-3 rounded-xl bg-dark-800 border border-dark-700 text-center">
          <p className={`text-2xl font-bold ${underMuscles > 2 ? 'text-red-400' : 'text-yellow-400'}`}>{underMuscles}</p>
          <p className="text-xs text-dark-400">Untertrainiert</p>
        </div>
      </div>

      {/* Muscle Map with Volume Overlay */}
      <div className="p-4 rounded-2xl bg-dark-800 border border-dark-700">
        <h3 className="text-white font-semibold mb-3 text-center text-sm">Muskel-Heatmap (Sätze/Woche)</h3>
        <MuscleMapMulti
          activeMuscles={report.filter(r => r.status !== 'untrained').map(r => r.muscle)}
          onMuscleClick={onMuscleClick}
          volumeData={volumeData}
        />
        {/* Volume scale */}
        <div className="flex items-center justify-center gap-2 mt-2 text-xs text-dark-500">
          <span className="w-3 h-3 rounded-sm bg-dark-600" /> 0
          <span className="w-3 h-3 rounded-sm opacity-55" style={{ backgroundColor: '#ef4444' }} /> 1-7
          <span className="w-3 h-3 rounded-sm opacity-75" style={{ backgroundColor: '#ef4444' }} /> 8-11
          <span className="w-3 h-3 rounded-sm opacity-95" style={{ backgroundColor: '#ef4444' }} /> 12+
        </div>
      </div>

      {/* Per-Muscle Detail */}
      <div className="space-y-2">
        <h3 className="text-white font-semibold text-sm">Detaillierte Analyse</h3>
        {report.map(r => (
          <div
            key={r.muscle}
            className="flex items-center gap-3 p-3 rounded-xl bg-dark-800 border border-dark-700 hover:border-dark-600 transition-all"
          >
            <div
              className="w-3 h-3 rounded-full flex-shrink-0"
              style={{ backgroundColor: r.color }}
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className="text-white text-sm font-medium">{r.name}</span>
                <span className="text-xs text-dark-400">{r.weeklySets} Sätze/Woche ({r.exerciseCount} Übungen)</span>
              </div>
              {/* Progress bar */}
              <div className="mt-1 h-1.5 rounded-full bg-dark-700 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.min(100, (r.weeklySets / 16) * 100)}%`,
                    backgroundColor: r.color,
                  }}
                />
              </div>
            </div>
            <span className={`text-xs px-2 py-1 rounded-full ${r.status === 'optimal' ? 'bg-green-500/20 text-green-400' : r.status === 'sufficient' ? 'bg-blue-500/20 text-blue-400' : r.status === 'under' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-dark-600/20 text-dark-500'}`}>
              {statusLabels[r.status].split(' ')[0]}
            </span>
          </div>
        ))}
      </div>

      {/* AI Recommendations */}
      <div className="p-4 rounded-2xl bg-gradient-to-br from-primary-500/10 to-transparent border border-primary-500/20">
        <h3 className="text-white font-semibold mb-3 text-sm">FitForge Analyse</h3>
        <div className="space-y-2 text-sm text-dark-300">
          {underMuscles === 0 && optimalMuscles >= 8 && (
            <p>Dein Plan ist sehr ausgewogen. Alle Muskelgruppen erhalten ausreichend Volumen.</p>
          )}
          {underMuscles > 0 && (
            <p>
              <span className="text-yellow-400 font-medium">{underMuscles} Muskelgruppen</span> sind untertrainiert.
              Erwäge, für diese Bereiche mehr Volumen einzuplanen:
            </p>
          )}
          {report.filter(r => r.status === 'untrained').map(r => (
            <div key={`rec-${r.muscle}`} className="flex items-center gap-2 ml-2">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: r.color }} />
              <span className="text-dark-400">{r.name}:</span>
              <span className="text-red-400">Keine Übungen! Füge mindestens 2 Übungen hinzu.</span>
            </div>
          ))}
          {report.filter(r => r.status === 'under').map(r => (
            <div key={`rec-${r.muscle}`} className="flex items-center gap-2 ml-2">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: r.color }} />
              <span className="text-dark-400">{r.name}:</span>
              <span className="text-yellow-400">Nur {r.weeklySets} Sätze. Ziel: mindestens 8-10 Sätze/Woche.</span>
            </div>
          ))}
          {totalSets < 60 && (
            <p className="mt-2 text-dark-400">
              Gesamtvolumen ({totalSets} Sätze/Woche) ist niedrig. Für optimale Hypertrophie werden 80-120 Sätze/Woche empfohlen.
            </p>
          )}
          {totalSets > 150 && (
            <p className="mt-2 text-yellow-400">
              Gesamtvolumen ({totalSets} Sätze/Woche) ist sehr hoch. Achte auf ausreichende Regeneration und reduziere ggf. Junk-Volume.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default MuscleAnalysis;
