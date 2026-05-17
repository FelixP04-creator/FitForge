import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { exercises, muscleGroups } from '../data/exercises';

// Simulated progress data generator
const generateMockData = (exerciseId: string) => {
  const now = new Date();
  const data = [];
  for (let i = 12; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i * 7);
    const baseWeight = exerciseId === 'squat' ? 80 : exerciseId === 'deadlift' ? 100 : exerciseId === 'bench-press' ? 60 : 40;
    const weight = baseWeight + Math.floor(Math.random() * 20) + i * 2.5;
    const reps = Math.floor(Math.random() * 4) + (exerciseId === 'calf-raise' ? 12 : 6);
    data.push({
      date: date.toLocaleDateString('de-DE', { month: 'short', day: 'numeric' }),
      weight,
      reps,
    });
  }
  return data;
};

function ProgressPage() {
  const [selectedExercise, setSelectedExercise] = useState('bench-press');
  const [newEntry, setNewEntry] = useState({ weight: '', reps: '' });
  const [entries, setEntries] = useState<{ date: string; weight: number; reps: number }[]>(() =>
    generateMockData('bench-press')
  );

  const allData = useMemo(() => {
    return exercises.map((ex) => ({
      ...ex,
      data: generateMockData(ex.id),
      latest: generateMockData(ex.id).slice(-1)[0],
    }));
  }, []);

  const chartData = useMemo(() => {
    if (selectedExercise === 'bench-press') return entries;
    return generateMockData(selectedExercise);
  }, [selectedExercise, entries]);

  const handleAddEntry = () => {
    const weight = parseFloat(newEntry.weight);
    const reps = parseInt(newEntry.reps);
    if (isNaN(weight) || isNaN(reps)) return;

    const entry = {
      date: new Date().toLocaleDateString('de-DE', { month: 'short', day: 'numeric' }),
      weight,
      reps,
    };
    setEntries((prev) => [...prev, entry]);
    setNewEntry({ weight: '', reps: '' });
  };

  const exercise = exercises.find((e) => e.id === selectedExercise);
  const muscleInfo = muscleGroups.find((m) => m.id === exercise?.muscleGroup);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="pt-20 pb-12 px-4"
    >
      <div className="max-w-6xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl sm:text-4xl font-bold text-white mb-2"
        >
          Fortschritt
        </motion.h1>
        <p className="text-dark-400 mb-8">
          Verfolge deine Entwicklung über Zeit.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar - Exercise List */}
          <div className="lg:col-span-1 space-y-2">
            <h3 className="text-white font-semibold mb-3">Übungen</h3>
            {allData.map((ex) => {
              const info = muscleGroups.find((m) => m.id === ex.muscleGroup);
              return (
                <button
                  key={ex.id}
                  onClick={() => setSelectedExercise(ex.id)}
                  className={`w-full text-left p-3 rounded-xl transition-all duration-200 ${
                    selectedExercise === ex.id
                      ? 'bg-primary-500/20 border border-primary-500/40'
                      : 'bg-dark-800 border border-dark-700 hover:border-dark-600'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-white text-sm font-medium">{ex.name}</span>
                    <span
                      className="text-xs px-2 py-0.5 rounded"
                      style={{ backgroundColor: info?.color + '30', color: info?.color }}
                    >
                      {ex.latest.weight}kg
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Main Content - Chart + Data */}
          <div className="lg:col-span-3 space-y-6">
            {/* Chart */}
            <div className="p-6 rounded-2xl bg-dark-800 border border-dark-700">
              <div className="flex items-center gap-3 mb-6">
                {muscleInfo && (
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-xs"
                    style={{ backgroundColor: muscleInfo.color }}
                  >
                    {muscleInfo.name.slice(0, 2).toUpperCase()}
                  </div>
                )}
                <h2 className="text-xl font-bold text-white">{exercise?.name}</h2>
              </div>

              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="date" stroke="#64748b" tick={{ fontSize: 11 }} />
                  <YAxis yAxisId="left" stroke="#ef4444" tick={{ fontSize: 11 }} />
                  <YAxis yAxisId="right" orientation="right" stroke="#3b82f6" tick={{ fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1e293b',
                      border: '1px solid #334155',
                      borderRadius: '8px',
                      color: '#f1f5f9',
                    }}
                  />
                  <Line
                    yAxisId="left"
                    type="monotone"
                    dataKey="weight"
                    stroke="#ef4444"
                    strokeWidth={3}
                    dot={{ fill: '#ef4444', r: 5, stroke: '#1e293b', strokeWidth: 2 }}
                    activeDot={{ r: 7, fill: '#ef4444' }}
                    name="Gewicht (kg)"
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="reps"
                    stroke="#3b82f6"
                    strokeWidth={3}
                    dot={{ fill: '#3b82f6', r: 5, stroke: '#1e293b', strokeWidth: 2 }}
                    activeDot={{ r: 7, fill: '#3b82f6' }}
                    name="Wiederholungen"
                  />
                </LineChart>
              </ResponsiveContainer>

              {/* Legend */}
              <div className="flex items-center gap-6 mt-4 justify-center">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <span className="text-dark-400 text-sm">Gewicht (kg)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-500" />
                  <span className="text-dark-400 text-sm">Wiederholungen</span>
                </div>
              </div>
            </div>

            {/* Add Entry */}
            <div className="p-6 rounded-2xl bg-dark-800 border border-dark-700">
              <h3 className="text-white font-semibold mb-4">Neuen Eintrag hinzufügen</h3>
              <div className="flex gap-3 flex-wrap">
                <input
                  type="number"
                  placeholder="Gewicht (kg)"
                  value={newEntry.weight}
                  onChange={(e) => setNewEntry((prev) => ({ ...prev, weight: e.target.value }))}
                  className="flex-1 min-w-[120px] px-4 py-3 bg-dark-900 border border-dark-600 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:border-primary-500 transition-colors"
                />
                <input
                  type="number"
                  placeholder="Wiederholungen"
                  value={newEntry.reps}
                  onChange={(e) => setNewEntry((prev) => ({ ...prev, reps: e.target.value }))}
                  className="flex-1 min-w-[120px] px-4 py-3 bg-dark-900 border border-dark-600 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:border-primary-500 transition-colors"
                />
                <button
                  onClick={handleAddEntry}
                  className="px-6 py-3 bg-primary-500 hover:bg-primary-600 text-white font-bold rounded-xl transition-all duration-200"
                >
                  Hinzufügen
                </button>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                {
                  label: 'Letztes Gewicht',
                  value: `${chartData[chartData.length - 1]?.weight ?? '-'} kg`,
                  color: 'text-red-400',
                },
                {
                  label: 'Letzte Reps',
                  value: `${chartData[chartData.length - 1]?.reps ?? '-'}`,
                  color: 'text-blue-400',
                },
                {
                  label: 'Startgewicht',
                  value: `${chartData[0]?.weight ?? '-'} kg`,
                  color: 'text-dark-400',
                },
                {
                  label: 'Steigerung',
                  value: chartData.length > 1
                    ? `+${(chartData[chartData.length - 1].weight - chartData[0].weight).toFixed(1)} kg`
                    : '-',
                  color: 'text-green-400',
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="p-4 rounded-xl bg-dark-800 border border-dark-700 text-center"
                >
                  <p className="text-dark-400 text-xs mb-1">{stat.label}</p>
                  <p className={`text-xl font-bold ${stat.color}`}>{stat.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default ProgressPage;
