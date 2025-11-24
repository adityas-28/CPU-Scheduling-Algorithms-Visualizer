import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPlus, FaTrash } from 'react-icons/fa';

const InputForm = ({ processes, setProcesses }) => {
  const [newProcess, setNewProcess] = useState({ arrivalTime: 0, burstTime: 1, priority: 1 });

  const addProcess = () => {
    setProcesses([...processes, { ...newProcess, id: processes.length + 1 }]);
    setNewProcess({ arrivalTime: 0, burstTime: 1, priority: 1 });
  };

  const removeProcess = (id) => {
    setProcesses(processes.filter(p => p.id !== id));
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }}
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm"
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-medium text-slate-200">Process Configuration</h3>
        <span className="text-xs text-slate-500 bg-slate-800 px-2 py-1 rounded">Count: {processes.length}</span>
      </div>
      
      <div className="flex flex-wrap gap-4 mb-8 items-end bg-slate-950/50 p-4 rounded-lg border border-slate-800/50">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Arrival Time</label>
          <input 
            type="number" 
            className="bg-slate-900 border border-slate-700 rounded-md px-3 py-2 text-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition w-32 text-sm"
            placeholder="0" 
            value={newProcess.arrivalTime} 
            onChange={(e) => setNewProcess({ ...newProcess, arrivalTime: parseInt(e.target.value) || 0 })}
          />
        </div>
        
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Burst Time</label>
          <input 
            type="number" 
            className="bg-slate-900 border border-slate-700 rounded-md px-3 py-2 text-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition w-32 text-sm"
            placeholder="1" 
            value={newProcess.burstTime} 
            onChange={(e) => setNewProcess({ ...newProcess, burstTime: parseInt(e.target.value) || 0 })}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Priority</label>
          <input 
            type="number" 
            className="bg-slate-900 border border-slate-700 rounded-md px-3 py-2 text-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition w-32 text-sm"
            placeholder="1" 
            value={newProcess.priority} 
            onChange={(e) => setNewProcess({ ...newProcess, priority: parseInt(e.target.value) || 0 })}
          />
        </div>

        <button 
          onClick={addProcess} 
          className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-5 py-2 rounded-md text-sm font-medium flex items-center gap-2 transition border border-slate-700 hover:border-slate-600"
        >
          <FaPlus size={12} /> Add Process
        </button>
      </div>

      <div className="max-h-60 overflow-y-auto pr-2 space-y-2 custom-scrollbar">
        {processes.length === 0 && (
          <div className="text-center py-8 border-2 border-dashed border-slate-800 rounded-lg">
            <p className="text-slate-600 text-sm">No processes added yet.</p>
          </div>
        )}
        {processes.map(p => (
          <motion.div 
            key={p.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="flex items-center justify-between bg-slate-950/30 rounded-md p-3 border border-slate-800/50 group hover:border-slate-700 transition"
          >
            <div className="flex gap-8 text-sm">
              <span className="font-mono font-medium text-indigo-400 w-12">P{p.id}</span>
              <span className="text-slate-500">AT: <span className="text-slate-300">{p.arrivalTime}</span></span>
              <span className="text-slate-500">BT: <span className="text-slate-300">{p.burstTime}</span></span>
              <span className="text-slate-500">Prio: <span className="text-slate-300">{p.priority}</span></span>
            </div>
            <button 
              onClick={() => removeProcess(p.id)} 
              className="text-slate-600 hover:text-red-400 p-1.5 rounded transition opacity-0 group-hover:opacity-100"
            >
              <FaTrash size={12} />
            </button>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default InputForm;
