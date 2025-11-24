import React from 'react';
import { motion } from 'framer-motion';

const colors = [
  'bg-emerald-600', 'bg-indigo-600', 'bg-amber-600', 'bg-rose-600', 
  'bg-cyan-600', 'bg-violet-600', 'bg-fuchsia-600', 'bg-lime-600'
];

const GanttChart = ({ data }) => {
  if (!data || data.length === 0) return null;

  const totalDuration = data[data.length - 1].endTime;
  const scale = 50; // pixels per time unit

  return (
    <motion.div 
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm overflow-hidden"
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }}
    >
      <h3 className="text-lg font-medium mb-6 text-slate-200">Gantt Chart Visualization</h3>
      
      <div className="overflow-x-auto pb-6 custom-scrollbar">
        <div className="relative h-24" style={{ width: `${Math.max(totalDuration * scale, 100)}px` }}>
          {data.map((item, index) => (
            <motion.div
              key={index}
              className={`absolute h-10 top-2 rounded shadow-sm flex items-center justify-center text-white/90 text-xs font-medium border border-white/10 ${colors[item.processId % colors.length]}`}
              style={{
                left: `${item.startTime * scale}px`,
                width: `${(item.endTime - item.startTime) * scale}px`
              }}
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: `${(item.endTime - item.startTime) * scale}px`, opacity: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <span className="drop-shadow-sm">P{item.processId}</span>
              
              <div className="absolute -bottom-6 left-0 text-[10px] text-slate-500 font-mono">
                {item.startTime}
              </div>
              <div className="absolute -bottom-6 right-0 text-[10px] text-slate-500 font-mono">
                {item.endTime}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default GanttChart;
