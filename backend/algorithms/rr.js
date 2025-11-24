const rr = (processes, timeQuantum) => {
    let remainingProcesses = processes.map(p => ({ ...p, remainingTime: p.burstTime }));
    let currentTime = 0;
    let ganttChart = [];
    let completedProcesses = [];
    let queue = [];
    let arrived = new Set();

    // Initial check for arrived processes
    remainingProcesses.sort((a, b) => a.arrivalTime - b.arrivalTime);
    
    // Push initial processes to queue
    remainingProcesses.forEach(p => {
        if (p.arrivalTime <= currentTime && !arrived.has(p.id)) {
            queue.push(p);
            arrived.add(p.id);
        }
    });

    while (completedProcesses.length < processes.length) {
        if (queue.length === 0) {
            // If queue is empty, jump to next arrival
            let nextProcess = remainingProcesses.find(p => !arrived.has(p.id));
            if (nextProcess) {
                currentTime = nextProcess.arrivalTime;
                remainingProcesses.forEach(p => {
                    if (p.arrivalTime <= currentTime && !arrived.has(p.id)) {
                        queue.push(p);
                        arrived.add(p.id);
                    }
                });
            }
            continue;
        }

        let process = queue.shift();
        let execTime = Math.min(process.remainingTime, timeQuantum);
        
        ganttChart.push({
            processId: process.id,
            startTime: currentTime,
            endTime: currentTime + execTime
        });

        currentTime += execTime;
        process.remainingTime -= execTime;

        // Check for new arrivals during execution
        remainingProcesses.forEach(p => {
            if (p.arrivalTime <= currentTime && !arrived.has(p.id)) {
                queue.push(p);
                arrived.add(p.id);
            }
        });

        if (process.remainingTime > 0) {
            queue.push(process);
        } else {
            const completionTime = currentTime;
            const turnaroundTime = completionTime - process.arrivalTime;
            const waitingTime = turnaroundTime - process.burstTime;

            completedProcesses.push({
                ...process,
                completionTime,
                turnaroundTime,
                waitingTime
            });
        }
    }

    return { processes: completedProcesses, ganttChart };
};

export default rr;
