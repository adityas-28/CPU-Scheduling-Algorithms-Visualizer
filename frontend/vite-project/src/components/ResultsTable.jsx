import React from 'react';
import { motion } from 'framer-motion';

const ResultsTable = ({ processes }) => {
  if (!processes || processes.length === 0) return null;

  const avgWT = processes.reduce((acc, p) => acc + p.waitingTime, 0) / processes.length;
  const avgTAT = processes.reduce((acc, p) => acc + p.turnaroundTime, 0) / processes.length;

  return (
    <motion.div 
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm"
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }}
    >
      <h3 className="text-lg font-medium mb-6 text-slate-200">Performance Metrics</h3>
      
      <div className="overflow-x-auto rounded-lg border border-slate-800">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-950 text-slate-400 text-xs uppercase tracking-wider">
              <th className="p-4 font-medium">Process ID</th>
              <th className="p-4 font-medium">Arrival Time</th>
              <th className="p-4 font-medium">Burst Time</th>
              <th className="p-4 font-medium">Completion Time</th>
              <th className="p-4 font-medium">Turnaround Time</th>
              <th className="p-4 font-medium">Waiting Time</th>
            </tr>
          </thead>
          <tbody className="text-slate-300 text-sm">
            {processes.map((p, index) => (
              <motion.tr 
                key={p.id} 
                className="border-t border-slate-800 hover:bg-slate-800/50 transition"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <td className="p-4 font-medium text-indigo-400">P{p.id}</td>
                <td className="p-4">{p.arrivalTime}</td>
                <td className="p-4">{p.burstTime}</td>
                <td className="p-4">{p.completionTime}</td>
                <td className="p-4 text-amber-500">{p.turnaroundTime}</td>
                <td className="p-4 text-emerald-500">{p.waitingTime}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-slate-950 rounded-lg p-4 border border-slate-800 flex justify-between items-center">
          <span className="text-slate-500 text-sm">Average Turnaround Time</span>
          <span className="text-xl font-medium text-slate-200">{avgTAT.toFixed(2)}</span>
        </div>
        <div className="bg-slate-950 rounded-lg p-4 border border-slate-800 flex justify-between items-center">
          <span className="text-slate-500 text-sm">Average Waiting Time</span>
          <span className="text-xl font-medium text-slate-200">{avgWT.toFixed(2)}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default ResultsTable;
