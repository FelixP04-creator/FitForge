import React, { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MuscleMapMulti from '../components/MuscleMapMulti';

import MuscleAnalysis from '../components/MuscleAnalysis';
import {
  MuscleGroup,
  muscleGroups as muscleGroupData,
  exercises as allExercises,
} from '../data/exercises';
import { trainingPlans, TrainingPlan, WorkoutDay, generateId } from '../data/plans';

const LOCAL_KEY = 'fitforge-custom-plans';

function loadCustomPlans(): TrainingPlan[] {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return [];
}

function saveCustomPlans(plans: TrainingPlan[]) {
  localStorage.setItem(LOCAL_KEY, JSON.stringify(plans));
}

type TabView = 'plan' | 'analysis';

function PlanerPage() {
  const [customPlans, setCustomPlans] = useState<TrainingPlan[]>(loadCustomPlans);
  const allPlans = useMemo(() => [...trainingPlans, ...customPlans], [customPlans]);
  const [selectedPlan, setSelectedPlan] = useState<TrainingPlan>(allPlans[0]);
  const [activeDay, setActiveDay] = useState(0);
  const [highlightedMuscle, setHighlightedMuscle] = useState<MuscleGroup | null>(null);
  const [filterMuscle, setFilterMuscle] = useState<MuscleGroup | null>(null);
  const [tabView, setTabView] = useState<TabView>('plan');
  const [showCustomDialog, setShowCustomDialog] = useState(false);
  const [customName, setCustomName] = useState('');
  const [swapIndex, setSwapIndex] = useState<number | null>(null);
  const [showSwapPanel, setShowSwapPanel] = useState(false);

  const isCustom = selectedPlan.isCustom;
  const currentDay: WorkoutDay = selectedPlan.days[activeDay];

  const dayExercises = useMemo(() => {
    return currentDay.exercises
      .map((e) => allExercises.find((ex) => ex.id === e.exerciseId))
      .filter((e): e is NonNullable<typeof e> => !!e);
  }, [currentDay]);

  const dayMuscles = useMemo(() => {
    const muscles = new Set<MuscleGroup>();
    dayExercises.forEach((e) => muscles.add(e.muscleGroup));
    return Array.from(muscles);
  }, [dayExercises]);

  const filteredExercises = useMemo(() => {
    if (!filterMuscle) return allExercises;
    return allExercises.filter((e) => e.muscleGroup === filterMuscle);
  }, [filterMuscle]);

  // Update plan (used for all mutations)
  const updatePlan = useCallback((updatedPlan: TrainingPlan) => {
    setSelectedPlan(updatedPlan);
    if (updatedPlan.isCustom) {
      setCustomPlans(prev => {
        const updated = prev.map(p => p.id === updatedPlan.id ? updatedPlan : p);
        saveCustomPlans(updated);
        return updated;
      });
    }
  }, []);

  // Create custom plan
  const createCustomPlan = () => {
    if (!customName.trim()) return;
    const newPlan: TrainingPlan = {
      id: generateId(),
      name: customName.trim(),
      level: 'intermediate',
      daysPerWeek: 1,
      description: 'Dein eigener Trainingsplan.',
      days: [{ id: generateId(), name: 'Tag 1', exercises: [] }],
      isCustom: true,
    };
    setCustomPlans(prev => { const u = [...prev, newPlan]; saveCustomPlans(u); return u; });
    setSelectedPlan(newPlan);
    setActiveDay(0);
    setCustomName('');
    setShowCustomDialog(false);
  };

  // Delete custom plan
  const deleteCustomPlan = (planId: string) => {
    setCustomPlans(prev => {
      const updated = prev.filter(p => p.id !== planId);
      saveCustomPlans(updated);
      return updated;
    });
    if (selectedPlan.id === planId) {
      setSelectedPlan(trainingPlans[0]);
      setActiveDay(0);
    }
  };

  // Add day to custom plan
  const addDay = () => {
    if (!isCustom) return;
    const updated = { ...selectedPlan, days: [...selectedPlan.days, { id: generateId(), name: `Tag ${selectedPlan.days.length + 1}`, exercises: [] }], daysPerWeek: selectedPlan.daysPerWeek + 1 };
    updatePlan(updated);
    setActiveDay(updated.days.length - 1);
  };

  // Rename day
  const renameDay = (dayIndex: number, newName: string) => {
    if (!isCustom) return;
    const updatedDays = selectedPlan.days.map((d, i) => i === dayIndex ? { ...d, name: newName } : d);
    updatePlan({ ...selectedPlan, days: updatedDays });
  };

  // Remove day from custom plan
  const removeDay = (dayIndex: number) => {
    if (!isCustom || selectedPlan.days.length <= 1) return;
    const updatedDays = selectedPlan.days.filter((_, i) => i !== dayIndex);
    updatePlan({ ...selectedPlan, days: updatedDays, daysPerWeek: updatedDays.length });
    if (activeDay >= updatedDays.length) setActiveDay(updatedDays.length - 1);
  };

  // Add exercise to current day
  const addExercise = (exerciseId: string) => {
    if (!isCustom) return;
    const exercise = allExercises.find(e => e.id === exerciseId);
    if (!exercise) return;
    const newEx = { exerciseId, sets: 3, reps: '10-12', rest: 90 };
    const updatedDays = selectedPlan.days.map((d, i) => i === activeDay ? { ...d, exercises: [...d.exercises, newEx] } : d);
    updatePlan({ ...selectedPlan, days: updatedDays });
  };

  // Swap exercise in plan (any plan type)
  const swapExercise = (oldIndex: number, newExerciseId: string) => {
    const exercise = allExercises.find(e => e.id === newExerciseId);
    if (!exercise) return;
    const updatedExs = currentDay.exercises.map((ex, i) => i === oldIndex ? { ...ex, exerciseId: newExerciseId } : ex);
    const updatedDays = selectedPlan.days.map((d, i) => i === activeDay ? { ...d, exercises: updatedExs } : d);
    if (isCustom) {
      updatePlan({ ...selectedPlan, days: updatedDays });
    } else {
      // For preset plans, create a copy in custom plans
      const newPlan: TrainingPlan = {
        ...selectedPlan,
        id: generateId(),
        name: selectedPlan.name + ' (angepasst)',
        isCustom: true,
        days: updatedDays,
      };
      setCustomPlans(prev => { const u = [...prev, newPlan]; saveCustomPlans(u); return u; });
      setSelectedPlan(newPlan);
    }
    setSwapIndex(null);
    setShowSwapPanel(false);
  };

  // Remove exercise from custom plan
  const removeExercise = (exIndex: number) => {
    if (!isCustom) return;
    const updatedExs = currentDay.exercises.filter((_, i) => i !== exIndex);
    const updatedDays = selectedPlan.days.map((d, i) => i === activeDay ? { ...d, exercises: updatedExs } : d);
    updatePlan({ ...selectedPlan, days: updatedDays });
  };

  // Update sets/reps
  const updateSetsReps = (exIndex: number, field: 'sets' | 'reps' | 'rest', value: string) => {
    if (!isCustom) return;
    const updatedExs = currentDay.exercises.map((ex, i) => i === exIndex ? { ...ex, [field]: field === 'reps' ? value : parseInt(value) || 0 } : ex);
    const updatedDays = selectedPlan.days.map((d, i) => i === activeDay ? { ...d, exercises: updatedExs } : d);
    updatePlan({ ...selectedPlan, days: updatedDays });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="pt-20 pb-12 px-4"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-2 flex-wrap gap-4">
          <div>
            <motion.h1 className="text-3xl sm:text-4xl font-bold text-white">Trainingsplan</motion.h1>
            <p className="text-dark-400 mt-1">Wähle einen Plan, passe ihn an und analysiere dein Training.</p>
          </div>
          <button
            onClick={() => setShowCustomDialog(true)}
            className="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white font-bold rounded-xl transition-all text-sm"
          >
            + Eigener Plan
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex gap-2 mb-6">
          <button onClick={() => setTabView('plan')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${tabView === 'plan' ? 'bg-primary-500 text-white' : 'bg-dark-800 text-dark-400 hover:text-white'}`}>
            Plan-Editor
          </button>
          <button onClick={() => setTabView('analysis')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${tabView === 'analysis' ? 'bg-primary-500 text-white' : 'bg-dark-800 text-dark-400 hover:text-white'}`}>
            KI-Analyse
          </button>
        </div>

        {/* Custom Plan Dialog */}
        <AnimatePresence>
          {showCustomDialog && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} className="bg-dark-800 rounded-2xl p-6 border border-dark-700 max-w-md w-full">
                <h2 className="text-xl font-bold text-white mb-4">Eigenen Plan erstellen</h2>
                <input
                  type="text"
                  placeholder="Name deines Plans..."
                  value={customName}
                  onChange={e => setCustomName(e.target.value)}
                  className="w-full px-4 py-3 bg-dark-900 border border-dark-600 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:border-primary-500 mb-4"
                  autoFocus
                  onKeyDown={e => e.key === 'Enter' && createCustomPlan()}
                />
                <div className="flex gap-3">
                  <button onClick={createCustomPlan} className="flex-1 px-4 py-3 bg-primary-500 hover:bg-primary-600 text-white font-bold rounded-xl transition-all">Erstellen</button>
                  <button onClick={() => { setShowCustomDialog(false); setCustomName(''); }} className="px-4 py-3 bg-dark-700 hover:bg-dark-600 text-dark-300 rounded-xl transition-all">Abbrechen</button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* PLAN EDITOR VIEW */}
        {tabView === 'plan' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left: Plan + Day editor */}
            <div className="lg:col-span-2 space-y-6">
              {/* Plan Selector */}
              <div className="flex gap-2 flex-wrap">
                {allPlans.map((plan) => (
                  <div key={plan.id} className="relative group">
                    <button
                      onClick={() => { setSelectedPlan(plan); setActiveDay(0); setFilterMuscle(null); }}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${selectedPlan.id === plan.id ? 'bg-primary-500 text-white' : 'bg-dark-800 text-dark-300 hover:text-white border border-dark-700'}`}
                    >
                      {plan.name}
                      {plan.isCustom && <span className="ml-1 text-xs opacity-60">*</span>}
                    </button>
                    {plan.isCustom && selectedPlan.id === plan.id && (
                      <button
                        onClick={() => deleteCustomPlan(plan.id)}
                        className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Plan löschen"
                      >&times;</button>
                    )}
                  </div>
                ))}
              </div>

              {/* Plan Info */}
              <div className="p-6 rounded-2xl bg-dark-800 border border-dark-700">
                <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                  <h2 className="text-xl font-bold text-white">
                    {selectedPlan.name}
                    {isCustom && <span className="text-xs text-primary-400 ml-2">(eigener Plan)</span>}
                  </h2>
                  <span className={`text-xs px-3 py-1 rounded-full border ${selectedPlan.level === 'beginner' ? 'bg-green-500/20 text-green-400 border-green-500/30' : selectedPlan.level === 'intermediate' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' : 'bg-red-500/20 text-red-400 border-red-500/30'}`}>
                    {selectedPlan.level === 'beginner' ? 'Anfänger' : selectedPlan.level === 'intermediate' ? 'Mittel' : 'Profi'}
                  </span>
                </div>
                <p className="text-dark-400 text-sm mb-4">{selectedPlan.description}</p>
                <p className="text-dark-300 text-sm">{selectedPlan.daysPerWeek} Tage / Woche</p>
              </div>

              {/* Day Tabs */}
              <div className="flex gap-2 flex-wrap items-center">
                {selectedPlan.days.map((day, i) => (
                  <div key={day.id} className="relative group/td">
                    <button
                      onClick={() => setActiveDay(i)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeDay === i ? 'bg-primary-500/20 text-primary-400 border border-primary-500/40' : 'bg-dark-800 text-dark-400 hover:text-white border border-dark-700'}`}
                    >
                      {isCustom ? (
                        <input
                          className="bg-transparent border-none text-inherit font-inherit text-sm outline-none w-24"
                          value={day.name}
                          onChange={e => renameDay(i, e.target.value)}
                          onClick={e => e.stopPropagation()}
                        />
                      ) : day.name}
                    </button>
                    {isCustom && selectedPlan.days.length > 1 && (
                      <button
                        onClick={() => removeDay(i)}
                        className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full text-xs flex items-center justify-center opacity-0 group-hover/td:opacity-100 transition-opacity"
                      >&times;</button>
                    )}
                  </div>
                ))}
                {isCustom && (
                  <button onClick={addDay} className="px-3 py-2 rounded-lg text-sm border border-dashed border-dark-600 text-dark-400 hover:text-white hover:border-dark-500 transition-all">
                    + Tag
                  </button>
                )}
              </div>

              {/* Day Exercises */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">
                  Übungen — {currentDay.name}
                  <span className="text-dark-500 text-sm ml-2">({currentDay.exercises.length} Übungen)</span>
                </h3>
                {currentDay.exercises.length === 0 && (
                  <div className="text-center py-8 text-dark-500 border border-dashed border-dark-700 rounded-xl">
                    {isCustom ? 'Füge Übungen aus der Datenbank hinzu (rechts) oder klicke auf eine Muskelgruppe.' : 'Keine Übungen für diesen Tag.'}
                  </div>
                )}
                <div className="space-y-2">
                  {currentDay.exercises.map((item, idx) => {
                    const exercise = allExercises.find((e) => e.id === item.exerciseId);
                    if (!exercise) return null;
                    return (
                      <div
                        key={`${item.exerciseId}-${idx}`}
                        className="p-4 rounded-xl bg-dark-800 border border-dark-700 hover:border-primary-500/30 transition-all duration-200"
                        onMouseEnter={() => setHighlightedMuscle(exercise.muscleGroup)}
                        onMouseLeave={() => setHighlightedMuscle(null)}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex-1 min-w-0">
                            <h4 className="text-white font-medium text-sm">{exercise.name}</h4>
                            <div className="flex items-center gap-3 mt-2 flex-wrap">
                              {isCustom ? (
                                <>
                                  <label className="text-xs text-dark-500">
                                    Sätze: <input type="number" className="w-12 bg-dark-900 border border-dark-600 rounded px-1 py-0.5 text-white text-xs" value={item.sets} onChange={e => updateSetsReps(idx, 'sets', e.target.value)} min={1} max={8} />
                                  </label>
                                  <label className="text-xs text-dark-500">
                                    Wdh: <input type="text" className="w-16 bg-dark-900 border border-dark-600 rounded px-1 py-0.5 text-white text-xs" value={item.reps} onChange={e => updateSetsReps(idx, 'reps', e.target.value)} />
                                  </label>
                                  <label className="text-xs text-dark-500">
                                    Pause: <input type="number" className="w-14 bg-dark-900 border border-dark-600 rounded px-1 py-0.5 text-white text-xs" value={item.rest} onChange={e => updateSetsReps(idx, 'rest', e.target.value)} min={30} step={15} />s
                                  </label>
                                </>
                              ) : (
                                <span className="text-dark-400 text-xs">
                                  {item.sets} S&times;{item.reps} &middot; {item.rest}s Pause
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center gap-2 ml-3">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: muscleGroupData.find((m) => m.id === exercise.muscleGroup)?.color }} />
                            <button
                              onClick={() => { setSwapIndex(idx); setShowSwapPanel(true); }}
                              className="text-xs px-2 py-1 rounded bg-dark-700 text-dark-400 hover:text-white hover:bg-dark-600 transition-all"
                              title="Übung austauschen"
                            >
                              &#x21C4;
                            </button>
                            {isCustom && (
                              <button
                                onClick={() => removeExercise(idx)}
                                className="text-xs px-2 py-1 rounded bg-dark-700 text-red-400 hover:bg-red-500/20 transition-all"
                              >&times;</button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Swap Panel */}
              <AnimatePresence>
                {showSwapPanel && swapIndex !== null && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                    <div className="p-4 rounded-2xl bg-dark-800 border border-yellow-500/30 mt-4">
                      <h4 className="text-white font-semibold mb-3 text-sm">Übung ersetzen mit:</h4>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-60 overflow-y-auto">
                        {allExercises.map(ex => (
                          <button
                            key={ex.id}
                            onClick={() => swapExercise(swapIndex!, ex.id)}
                            className="text-left p-2 rounded-lg bg-dark-900 border border-dark-700 hover:border-primary-500/50 text-xs text-dark-300 hover:text-white transition-all truncate"
                          >
                            {ex.name}
                          </button>
                        ))}
                      </div>
                      <button onClick={() => { setSwapIndex(null); setShowSwapPanel(false); }} className="mt-3 text-xs text-dark-500 hover:text-white">Abbrechen</button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Right: Muscle Map + Exercise DB */}
            <div className="space-y-6">
              <div className="p-4 rounded-2xl bg-dark-800 border border-dark-700">
                <h3 className="text-white font-semibold mb-2 text-center text-sm">Muskelkarte (Multi-View)</h3>
                <MuscleMapMulti
                  activeMuscles={dayMuscles}
                  highlightedMuscle={highlightedMuscle}
                  onMuscleClick={(muscle) => {
                    setFilterMuscle(filterMuscle === muscle ? null : muscle);
                    if (isCustom && !currentDay.exercises.find(e => allExercises.find(ex => ex.id === e.exerciseId)?.muscleGroup === muscle)) {
                      const firstEx = allExercises.find(e => e.muscleGroup === muscle);
                      if (firstEx) addExercise(firstEx.id);
                    }
                  }}
                />
              </div>

              <div>
                <h3 className="text-white font-semibold mb-3 text-sm">
                  Übungsdatenbank ({allExercises.length} Übungen)
                  {filterMuscle && <span className="text-dark-400 ml-2">— {muscleGroupData.find(m => m.id === filterMuscle)?.name}</span>}
                </h3>
                <div className="max-h-[500px] overflow-y-auto space-y-2 pr-1">
                  {filteredExercises.map(ex => (
                    <div
                      key={ex.id}
                      className="p-3 rounded-xl bg-dark-800 border border-dark-700 hover:border-primary-500/30 transition-all group cursor-pointer"
                      onClick={() => isCustom ? addExercise(ex.id) : null}
                      onMouseEnter={() => setHighlightedMuscle(ex.muscleGroup)}
                      onMouseLeave={() => setHighlightedMuscle(null)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1 min-w-0">
                          <p className="text-white text-sm font-medium truncate">{ex.name}</p>
                          <p className="text-dark-500 text-xs truncate">{ex.subGroup} &middot; {ex.difficulty === 'beginner' ? 'Anfänger' : ex.difficulty === 'intermediate' ? 'Mittel' : 'Profi'}</p>
                        </div>
                        <div className="w-2.5 h-2.5 rounded-full ml-2 flex-shrink-0" style={{ backgroundColor: muscleGroupData.find(m => m.id === ex.muscleGroup)?.color }} />
                      </div>
                      {isCustom && (
                        <div className="mt-1 text-xs text-primary-400 opacity-0 group-hover:opacity-100 transition-opacity">
                          Klicken zum Hinzufügen
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ANALYSIS VIEW */}
        {tabView === 'analysis' && (
          <div>
            <p className="text-dark-400 mb-6 text-sm">Wähle einen Plan um die Analyse zu sehen: <span className="text-white">{selectedPlan.name}</span></p>
            <MuscleAnalysis
              weekPlan={selectedPlan.days}
              onMuscleClick={(muscle) => {
                setFilterMuscle(muscle);
                setTabView('plan');
              }}
            />
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default PlanerPage;
