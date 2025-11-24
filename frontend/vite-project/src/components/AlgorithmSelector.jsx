import React from 'react';
import { motion } from 'framer-motion';

const AlgorithmSelector = ({ selectedAlgo, setSelectedAlgo, timeQuantum, setTimeQuantum }) => {
  return (
    <motion.div 
      className="flex flex-wrap gap-6 items-center bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="flex flex-col gap-2 flex-grow">
        <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Scheduling Algorithm</label>
        <div className="relative">
          <select 
            value={selectedAlgo} 
            onChange={(e) => setSelectedAlgo(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-md px-4 py-2.5 text-slate-200 appearance-none focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 cursor-pointer hover:border-slate-600 transition text-sm"
          >
            <option value="FCFS">First Come First Serve (FCFS)</option>
            <option value="SJF">Shortest Job First (SJF)</option>
            <option value="SRTF">Shortest Remaining Time First (SRTF)</option>
            <option value="RR">Round Robin (RR)</option>
            <option value="PRIORITY">Priority Scheduling</option>
            <option value="MLQ">Multi-Level Queue (MLQ)</option>
            <option value="MLFQ">Multi-Level Feedback Queue (MLFQ)</option>
          </select>
          <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none text-slate-500 text-xs">
            ▼
          </div>
        </div>
      </div>

      {(selectedAlgo === 'RR' || selectedAlgo === 'MLFQ') && (
        <div className="flex flex-col gap-2 w-40">
          <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Time Quantum</label>
          <input 
            type="number" 
            value={timeQuantum} 
            onChange={(e) => setTimeQuantum(parseInt(e.target.value))} 
            min="1"
            className="bg-slate-950 border border-slate-700 rounded-md px-3 py-2.5 text-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition text-sm"
          />
        </div>
      )}
    </motion.div>
  );
};

export default AlgorithmSelector;
