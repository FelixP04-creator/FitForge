import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ProgressChartProps {
  data: { date: string; weight: number; reps: number }[];
  exerciseName: string;
}

function ProgressChart({ data, exerciseName }: ProgressChartProps) {
  if (data.length === 0) {
    return (
      <div className="text-center py-8 text-dark-400">
        Noch keine Daten für {exerciseName}
      </div>
    );
  }

  return (
    <div className="bg-dark-800 rounded-xl p-4 border border-dark-700">
      <h3 className="text-white font-semibold mb-4">{exerciseName} - Fortschritt</h3>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis dataKey="date" stroke="#64748b" tick={{ fontSize: 12 }} />
          <YAxis yAxisId="left" stroke="#ef4444" tick={{ fontSize: 12 }} />
          <YAxis yAxisId="right" orientation="right" stroke="#3b82f6" tick={{ fontSize: 12 }} />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1e293b',
              border: '1px solid #334155',
              borderRadius: '8px',
            }}
          />
          <Line
            yAxisId="left"
            type="monotone"
            dataKey="weight"
            stroke="#ef4444"
            strokeWidth={2}
            dot={{ fill: '#ef4444', r: 4 }}
            name="Gewicht (kg)"
          />
          <Line
            yAxisId="right"
            type="monotone"
            dataKey="reps"
            stroke="#3b82f6"
            strokeWidth={2}
            dot={{ fill: '#3b82f6', r: 4 }}
            name="Wiederholungen"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ProgressChart;
