import express from 'express';
const router = express.Router();

import fcfs from './algorithms/fcfs.js';
import sjf from './algorithms/sjf.js';
import srtf from './algorithms/srtf.js';
import rr from './algorithms/rr.js';
import priority from './algorithms/priority.js';
import mlq from './algorithms/mlq.js';
import mlfq from './algorithms/mlfq.js';

router.post('/solve', (req, res) => {
    const { algorithm, processes, timeQuantum, priorityType, queues } = req.body;
    
    let result = {};

    try {
        switch (algorithm) {
            case 'FCFS':
                result = fcfs(processes);
                break;
            case 'SJF':
                result = sjf(processes);
                break;
            case 'SRTF':
                result = srtf(processes);
                break;
            case 'RR':
                result = rr(processes, timeQuantum);
                break;
            case 'PRIORITY':
                result = priority(processes, priorityType); // priorityType: 'preemptive' or 'non-preemptive'
                break;
            case 'MLQ':
                result = mlq(processes, queues);
                break;
            case 'MLFQ':
                result = mlfq(processes, queues, timeQuantum);
                break;
            default:
                return res.status(400).json({ error: 'Invalid algorithm selected' });
        }
        res.json(result);
    } catch (error) {
        console.error("Algorithm Error:", error);
        res.status(500).json({ error: error.message });
    }
});

export default router;
