import fcfs from './algorithms/fcfs.js';
import sjf from './algorithms/sjf.js';
import rr from './algorithms/rr.js';

const testProcesses = [
    { id: 1, arrivalTime: 0, burstTime: 5, priority: 2 },
    { id: 2, arrivalTime: 1, burstTime: 3, priority: 1 },
    { id: 3, arrivalTime: 2, burstTime: 8, priority: 3 }
];

console.log("Testing FCFS...");
const fcfsResult = fcfs(testProcesses);
console.log("FCFS Result:", JSON.stringify(fcfsResult.processes.map(p => ({ id: p.id, CT: p.completionTime })), null, 2));

console.log("\nTesting SJF...");
const sjfResult = sjf(testProcesses);
console.log("SJF Result:", JSON.stringify(sjfResult.processes.map(p => ({ id: p.id, CT: p.completionTime })), null, 2));

console.log("\nTesting RR (Quantum=2)...");
const rrResult = rr(testProcesses, 2);
console.log("RR Result:", JSON.stringify(rrResult.processes.map(p => ({ id: p.id, CT: p.completionTime })), null, 2));

console.log("\nTests Completed.");
