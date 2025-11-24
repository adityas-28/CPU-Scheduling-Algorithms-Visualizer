const mlfq = (processes, queues, timeQuantum) => {
    // queues: [{ id: 1, priority: 1, timeQuantum: 2 }, { id: 2, priority: 2, timeQuantum: 4 }, { id: 3, priority: 3, algorithm: 'FCFS' }]
    // Processes start at highest priority queue (lowest id/priority number)
    
    let currentTime = 0;
    let ganttChart = [];
    let completedProcesses = [];
    let remainingProcesses = processes.map(p => ({ 
        ...p, 
        remainingTime: p.burstTime, 
        currentQueueIndex: 0 // Start at first queue
    }));
    
    // Sort queues by priority (assuming array order is priority order for simplicity, or sort by explicit priority)
    queues.sort((a, b) => a.priority - b.priority);

    let queueMap = queues.map(q => ({ ...q, processes: [] }));
    
    // Initial arrival
    remainingProcesses.sort((a, b) => a.arrivalTime - b.arrivalTime);
    let arrivedSet = new Set();

    let allCompleted = false;

    while (!allCompleted) {
        // Check for new arrivals and put them in the highest priority queue
        remainingProcesses.forEach(p => {
            if (p.arrivalTime <= currentTime && !arrivedSet.has(p.id) && p.remainingTime > 0) {
                queueMap[0].processes.push(p);
                arrivedSet.add(p.id);
            }
        });

        let processExecuted = false;

        for (let i = 0; i < queueMap.length; i++) {
            let currentQueue = queueMap[i];
            
            if (currentQueue.processes.length > 0) {
                let process = currentQueue.processes.shift();
                
                let execTime = 1;
                let quantum = currentQueue.timeQuantum || Infinity; // FCFS has infinite quantum
                
                // Execute for 1 unit or until completion/quantum
                // For MLFQ, we usually execute for the full quantum unless preempted by higher priority arrival?
                // Or step-by-step to check arrivals? Step-by-step is safer for simulation.
                
                if (ganttChart.length > 0 && ganttChart[ganttChart.length - 1].processId === process.id) {
                    ganttChart[ganttChart.length - 1].endTime++;
                } else {
                    ganttChart.push({
                        processId: process.id,
                        startTime: currentTime,
                        endTime: currentTime + 1
                    });
                }

                process.remainingTime--;
                // Track time spent in this quantum for this specific execution instance? 
                // Simplified: We just decrement remaining time. 
                // But we need to know if it exceeded quantum.
                // We need to track 'timeExecutedInCurrentQueue' for the process.
                if (!process.timeExecutedInCurrentQueue) process.timeExecutedInCurrentQueue = 0;
                process.timeExecutedInCurrentQueue++;

                currentTime++;
                processExecuted = true;

                // Check for new arrivals that might preempt (if higher priority queue was empty but now has arrival)
                // In strict MLFQ, if a process arrives in Q1 while Q2 is running, Q2 is preempted.
                // Our outer loop checks queues from top, so next iteration will pick Q1 if arrival happened.
                
                if (process.remainingTime === 0) {
                    const completionTime = currentTime;
                    const turnaroundTime = completionTime - process.arrivalTime;
                    const waitingTime = turnaroundTime - process.burstTime;
                    
                    completedProcesses.push({
                        ...process,
                        completionTime,
                        turnaroundTime,
                        waitingTime
                    });
                } else {
                    // Check Quantum
                    if (currentQueue.algorithm !== 'FCFS' && process.timeExecutedInCurrentQueue >= quantum) {
                        // Demote to next queue
                        process.timeExecutedInCurrentQueue = 0;
                        let nextQueueIndex = i + 1;
                        if (nextQueueIndex < queueMap.length) {
                            process.currentQueueIndex = nextQueueIndex;
                            queueMap[nextQueueIndex].processes.push(process);
                        } else {
                            // Stay in last queue (usually FCFS or RR)
                            currentQueue.processes.push(process);
                        }
                    } else {
                        // Keep in same queue (RR rotation or just not finished quantum)
                        // If RR, should go to back of THIS queue?
                        // If we are doing step-by-step 1 unit, we should probably put it back at HEAD if quantum not expired?
                        // Or back at TAIL? Standard RR puts at tail only after quantum.
                        // Here we are simulating 1 unit.
                        // If quantum not reached, it should technically continue running UNLESS preempted.
                        // So put at HEAD.
                        currentQueue.processes.unshift(process); 
                        
                        // BUT, if we want to allow preemption by higher queue, we stop here and loop again.
                        // If we put at head, next loop picks it up again immediately if no higher queue has process.
                    }
                }
                break; // Break queue loop to re-evaluate priorities
            }
        }

        if (!processExecuted) {
             if (completedProcesses.length === processes.length) {
                allCompleted = true;
            } else {
                currentTime++;
            }
        }
    }

    return { processes: completedProcesses, ganttChart };
};

export default mlfq;
