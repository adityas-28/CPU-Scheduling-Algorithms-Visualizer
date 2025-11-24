import React, { useState } from 'react';
import axios from 'axios';
import InputForm from './components/InputForm';
import AlgorithmSelector from './components/AlgorithmSelector';
import GanttChart from './components/GanttChart';
import ResultsTable from './components/ResultsTable';
import './App.css';

function App() {
  const [processes, setProcesses] = useState([]);
  const [selectedAlgo, setSelectedAlgo] = useState('FCFS');
  const [timeQuantum, setTimeQuantum] = useState(2);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSolve = async () => {
    if (processes.length === 0) {
      alert("Please add at least one process.");
      return;
    }

    setLoading(true);
    try {
      let payload = {
        algorithm: selectedAlgo,
        processes: processes,
        timeQuantum: timeQuantum,
        queues: [
            { id: 1, priority: 1, algorithm: 'RR', timeQuantum: 2 },
            { id: 2, priority: 2, algorithm: 'RR', timeQuantum: 4 },
            { id: 3, priority: 3, algorithm: 'FCFS' }
        ]
      };

      // Updated to port 8000 as per user's backend change
      const response = await axios.post('http://localhost:8000/api/solve', payload);
      setResults(response.data);
    } catch (error) {
      console.error("Error solving:", error);
      alert("Failed to solve. Check backend connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-10 font-sans selection:bg-indigo-500/30">
      <div className="max-w-5xl mx-auto">
        <header className="mb-12 text-center">
          <h1 className="text-5xl font-light tracking-tight text-slate-100 mb-2">
            CPU Scheduling Visualizer
          </h1>
        </header>
        
        <div className="space-y-6">
          <InputForm processes={processes} setProcesses={setProcesses} />
          
          <AlgorithmSelector 
            selectedAlgo={selectedAlgo} 
            setSelectedAlgo={setSelectedAlgo}
            timeQuantum={timeQuantum}
            setTimeQuantum={setTimeQuantum}
          />

          <div className="flex justify-center pt-4">
            <button 
              onClick={handleSolve}
              className="px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-lg shadow-lg shadow-indigo-900/20 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={loading}
            >
              {loading ? 'Processing...' : 'Run Simulation'}
            </button>
          </div>

          {results && (
            <div className="space-y-6 animate-fade-in-up">
              <GanttChart data={results.ganttChart} />
              <ResultsTable processes={results.processes} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
