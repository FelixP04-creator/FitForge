import React from 'react';
import { Link } from 'react-router-dom';
import { Exercise } from '../data/exercises';

interface ExerciseListProps {
  exercises: Exercise[];
  showMuscleGroup?: boolean;
}

const ExerciseItem = React.memo(({ exercise }: { exercise: Exercise }) => {
  const difficultyColors = {
    beginner: 'bg-green-500/20 text-green-400 border-green-500/30',
    intermediate: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    advanced: 'bg-red-500/20 text-red-400 border-red-500/30',
  };

  return (
    <Link
      to={`/exercise/${exercise.id}`}
      className="block p-4 rounded-xl bg-dark-800 border border-dark-700 hover:border-primary-500/50 transition-all duration-200 group"
    >
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-white font-semibold group-hover:text-primary-400 transition-colors">
            {exercise.name}
          </h3>
          <p className="text-dark-400 text-sm mt-1 line-clamp-1">{exercise.description}</p>
        </div>
        <div className="flex items-center gap-2">
          <span
            className={`text-xs px-2 py-1 rounded-full border ${difficultyColors[exercise.difficulty]}`}
          >
            {exercise.difficulty === 'beginner' ? 'Anfänger' : exercise.difficulty === 'intermediate' ? 'Mittel' : 'Profi'}
          </span>
          <svg
            className="w-5 h-5 text-dark-500 group-hover:text-primary-400 transition-colors"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </Link>
  );
});

function ExerciseList({ exercises, showMuscleGroup }: ExerciseListProps) {
  if (exercises.length === 0) {
    return (
      <div className="text-center py-12 text-dark-400">
        <p className="text-lg">Keine Übungen gefunden</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {exercises.map((exercise) => (
        <ExerciseItem key={exercise.id} exercise={exercise} />
      ))}
    </div>
  );
}

export default ExerciseList;
