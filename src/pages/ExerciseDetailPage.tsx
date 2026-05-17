import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { exercises, muscleGroups } from '../data/exercises';

function ExerciseDetailPage() {
  const { id } = useParams<{ id: string }>();
  const exercise = exercises.find((e) => e.id === id);

  if (!exercise) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="pt-24 px-4 text-center"
      >
        <h1 className="text-2xl font-bold text-white mb-4">Übung nicht gefunden</h1>
        <Link to="/planer" className="text-primary-400 hover:text-primary-300">
          Zurück zum Planer
        </Link>
      </motion.div>
    );
  }

  const muscleInfo = muscleGroups.find((m) => m.id === exercise.muscleGroup);

  const difficultyLabels = {
    beginner: 'Anfänger',
    intermediate: 'Mittel',
    advanced: 'Fortgeschritten',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="pt-20 pb-12 px-4"
    >
      <div className="max-w-3xl mx-auto">
        {/* Back Link */}
        <Link
          to="/planer"
          className="inline-flex items-center gap-2 text-dark-400 hover:text-white transition-colors mb-6"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Zurück zum Planer
        </Link>

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm"
              style={{ backgroundColor: muscleInfo?.color ?? '#666' }}
            >
              {muscleInfo?.name.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">{exercise.name}</h1>
              <p className="text-dark-400 text-sm">{muscleInfo?.name}</p>
            </div>
          </div>

          <div className="flex gap-2 flex-wrap">
            <span className="text-xs px-3 py-1 rounded-full bg-dark-800 text-dark-300 border border-dark-700">
              {difficultyLabels[exercise.difficulty]}
            </span>
            {exercise.equipment.map((eq) => (
              <span
                key={eq}
                className="text-xs px-3 py-1 rounded-full bg-primary-500/10 text-primary-400 border border-primary-500/20"
              >
                {eq}
              </span>
            ))}
          </div>
        </div>

        {/* Description */}
        <div className="p-6 rounded-2xl bg-dark-800 border border-dark-700 mb-6">
          <p className="text-dark-200 leading-relaxed">{exercise.description}</p>
        </div>

        {/* Instructions */}
        <div className="p-6 rounded-2xl bg-dark-800 border border-dark-700 mb-6">
          <h2 className="text-lg font-bold text-white mb-4">Ausführung</h2>
          <ol className="space-y-3">
            {exercise.instructions.map((step, i) => (
              <li key={i} className="flex gap-3 text-dark-200">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary-500/20 text-primary-400 text-xs flex items-center justify-center font-bold">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </div>

        {/* Tips */}
        <div className="p-6 rounded-2xl bg-dark-800 border border-primary-500/20 mb-6">
          <h2 className="text-lg font-bold text-primary-400 mb-4">Tipps</h2>
          <ul className="space-y-2">
            {exercise.tips.map((tip, i) => (
              <li key={i} className="flex gap-3 text-dark-200">
                <span className="text-primary-400">&#x25B8;</span>
                {tip}
              </li>
            ))}
          </ul>
        </div>

        {/* Science: Rationale */}
        <div className="p-6 rounded-2xl bg-dark-800 border border-blue-500/20 mb-6">
          <h2 className="text-lg font-bold text-blue-400 mb-3">Warum diese Übung?</h2>
          <p className="text-dark-200 text-sm leading-relaxed">{exercise.science.rationale}</p>
        </div>

        {/* Science: Biomechanics */}
        <div className="p-6 rounded-2xl bg-dark-800 border border-green-500/20 mb-6">
          <h2 className="text-lg font-bold text-green-400 mb-3">Biomechanik</h2>
          <p className="text-dark-200 text-sm leading-relaxed">{exercise.science.biomechanics}</p>
        </div>

        {/* Science: Studies */}
        {exercise.science.keyStudies.length > 0 && (
          <div className="p-6 rounded-2xl bg-dark-800 border border-yellow-500/20 mb-6">
            <h2 className="text-lg font-bold text-yellow-400 mb-4">Wissenschaftliche Studien</h2>
            <div className="space-y-3">
              {exercise.science.keyStudies.map((study, i) => (
                <div key={i} className="p-4 rounded-xl bg-dark-900/50 border border-dark-700">
                  <p className="text-dark-200 text-sm leading-relaxed">{study.finding}</p>
                  <p className="text-dark-500 text-xs mt-2">
                    {study.authors} ({study.year}){study.journal ? ` — ${study.journal}` : ''}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Science: EMG & Programming */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          {exercise.science.emgRanking && (
            <div className="p-4 rounded-xl bg-dark-800 border border-primary-500/20">
              <h3 className="text-xs font-semibold text-primary-400 uppercase mb-2">EMG-Ranking</h3>
              <p className="text-dark-300 text-sm">{exercise.science.emgRanking}</p>
            </div>
          )}
          {exercise.science.optimalVolume && (
            <div className="p-4 rounded-xl bg-dark-800 border border-primary-500/20">
              <h3 className="text-xs font-semibold text-primary-400 uppercase mb-2">Optimales Volumen</h3>
              <p className="text-dark-300 text-sm">{exercise.science.optimalVolume}</p>
            </div>
          )}
          {exercise.science.tempoRecommendation && (
            <div className="p-4 rounded-xl bg-dark-800 border border-primary-500/20">
              <h3 className="text-xs font-semibold text-primary-400 uppercase mb-2">Tempo-Empfehlung</h3>
              <p className="text-dark-300 text-sm">{exercise.science.tempoRecommendation}</p>
            </div>
          )}
        </div>

        {/* Training recommendations */}
        <div className="p-6 rounded-2xl bg-gradient-to-br from-primary-500/10 to-transparent border border-primary-500/20">
          <h2 className="text-lg font-bold text-white mb-3">Praktische Empfehlung</h2>
          <p className="text-dark-300 text-sm">
            {exercise.difficulty === 'beginner'
              ? 'Perfekt für den Einstieg. Fokussiere dich auf saubere Technik mit moderatem Gewicht (60-70% deines Max). 2-3 Mal pro Woche einbauen.'
              : exercise.difficulty === 'intermediate'
              ? 'Für Fortgeschrittene geeignet. Arbeite mit 70-85% deines Maximalgewichts. Achte auf progressive Überlastung.'
              : 'Nur mit sauberer Technik ausführen. Arbeite im Bereich 80-95% deines Maximalgewichts. Ausreichende Regeneration einplanen.'}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default ExerciseDetailPage;
