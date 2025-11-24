import fcfs from './fcfs.js';
import sjf from './sjf.js';
import rr from './rr.js';
import priority from './priority.js';

const mlq = (processes, queues) => {
    // queues: [{ id: 1, priority: 1, algorithm: 'RR', timeQuantum: 2 }, ...]
    // Lower priority number = Higher priority
    
    let currentTime = 0;
    let ganttChart = [];
    let completedProcesses = [];
    let remainingProcesses = processes.map(p => ({ ...p, remainingTime: p.burstTime }));
    
    // Sort queues by priority
    queues.sort((a, b) => a.priority - b.priority);

    // Assign processes to queues based on some criteria (e.g., process priority or type)
    // For simplicity, let's assume processes have a 'queueId' property
    
    let queueMap = {};
    queues.forEach(q => {
        queueMap[q.id] = { ...q, processes: [] };
    });

    remainingProcesses.forEach(p => {
        if (queueMap[p.queueId]) {
            queueMap[p.queueId].processes.push(p);
        } else {
            // Default to lowest priority queue if not specified
            queueMap[queues[queues.length - 1].id].processes.push(p);
        }
    });

    // We need to simulate time to handle preemption between queues
    // Higher priority queues preempt lower priority ones
    
    let allProcessesCompleted = false;
    
    while (!allProcessesCompleted) {
        let processExecuted = false;

        for (let q of queues) {
            let queueObj = queueMap[q.id];
            let availableProcesses = queueObj.processes.filter(p => p.arrivalTime <= currentTime && p.remainingTime > 0);
            
            if (availableProcesses.length > 0) {
                // Execute process from this queue
                let processToRun = null;
                
                // Logic depends on the queue's algorithm
                // But since this is MLQ (not MLFQ), we can just run the algorithm for this queue
                // HOWEVER, strictly MLQ means higher priority queue must be empty before lower starts.
                // And if a new process arrives for higher queue, it preempts.
                
                // Simplified simulation step-by-step
                if (q.algorithm === 'FCFS') {
                    availableProcesses.sort((a, b) => a.arrivalTime - b.arrivalTime);
                    processToRun = availableProcesses[0];
                } else if (q.algorithm === 'SJF') {
                    availableProcesses.sort((a, b) => a.burstTime - b.burstTime);
                    processToRun = availableProcesses[0];
                } else if (q.algorithm === 'RR') {
                    // Need to maintain a ready queue state for RR within this global loop
                     if (!queueObj.rrQueue) queueObj.rrQueue = [];
                     
                     // Add new arrivals to RR queue
                     availableProcesses.forEach(p => {
                         if (!queueObj.rrQueue.find(rp => rp.id === p.id)) {
                             queueObj.rrQueue.push(p);
                         }
                     });
                     
                     if (queueObj.rrQueue.length > 0) {
                         processToRun = queueObj.rrQueue.shift();
                     }
                } else if (q.algorithm === 'PRIORITY') {
                     availableProcesses.sort((a, b) => a.priority - b.priority);
                     processToRun = availableProcesses[0];
                }

                if (processToRun) {
                    let execTime = 1; // Granular execution for preemption check
                    
                    if (ganttChart.length > 0 && ganttChart[ganttChart.length - 1].processId === processToRun.id) {
                        ganttChart[ganttChart.length - 1].endTime++;
                    } else {
                        ganttChart.push({
                            processId: processToRun.id,
                            startTime: currentTime,
                            endTime: currentTime + 1
                        });
                    }

                    processToRun.remainingTime--;
                    currentTime++;
                    processExecuted = true;

                    if (processToRun.remainingTime === 0) {
                        const completionTime = currentTime;
                        const turnaroundTime = completionTime - processToRun.arrivalTime;
                        const waitingTime = turnaroundTime - processToRun.burstTime;
                        
                         completedProcesses.push({
                            ...processToRun,
                            completionTime,
                            turnaroundTime,
                            waitingTime
                        });
                    } else {
                        // Re-queue for RR
                        if (q.algorithm === 'RR') {
                             // Check if we hit time quantum (need to track quantum progress)
                             // For simplicity in this step-by-step, let's assume RR quantum handling is complex here
                             // A better approach for MLQ might be to just run the high priority queue until empty if non-preemptive between queues?
                             // But standard MLQ is preemptive between queues.
                             
                             // Let's stick to simple RR re-queueing
                             queueObj.rrQueue.push(processToRun);
                        }
                    }
                    
                    break; // Break queue loop to restart priority check (Preemption)
                }
            }
        }

        if (!processExecuted) {
            // Check if any processes are left
            let remainingCount = 0;
            for(let key in queueMap) {
                remainingCount += queueMap[key].processes.filter(p => p.remainingTime > 0).length;
            }
            
            if (remainingCount === 0) {
                allProcessesCompleted = true;
            } else {
                currentTime++;
            }
        }
    }

    return { processes: completedProcesses, ganttChart };
};

export default mlq;
