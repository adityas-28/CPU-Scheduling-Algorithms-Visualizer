const priority = (processes, type = 'non-preemptive') => {
    // Lower priority number = Higher priority
    let remainingProcesses = processes.map(p => ({ ...p, remainingTime: p.burstTime }));
    let currentTime = 0;
    let ganttChart = [];
    let completedProcesses = [];
    let n = processes.length;
    let completedCount = 0;

    remainingProcesses.sort((a, b) => a.arrivalTime - b.arrivalTime);

    if (type === 'non-preemptive') {
        let remaining = [...remainingProcesses];
        while (remaining.length > 0) {
            let available = remaining.filter(p => p.arrivalTime <= currentTime);
            if (available.length === 0) {
                currentTime = remaining[0].arrivalTime;
                continue;
            }
            available.sort((a, b) => a.priority - b.priority);
            let process = available[0];
            
            ganttChart.push({
                processId: process.id,
                startTime: currentTime,
                endTime: currentTime + process.burstTime
            });
            
            currentTime += process.burstTime;
            
            const completionTime = currentTime;
            const turnaroundTime = completionTime - process.arrivalTime;
            const waitingTime = turnaroundTime - process.burstTime;

            completedProcesses.push({
                ...process,
                completionTime,
                turnaroundTime,
                waitingTime
            });

            remaining = remaining.filter(p => p.id !== process.id);
        }
    } else {
        // Preemptive Priority
        let lastProcessId = -1;
        while (completedCount < n) {
            let available = remainingProcesses.filter(p => p.arrivalTime <= currentTime && p.remainingTime > 0);
            
            if (available.length === 0) {
                currentTime++;
                continue;
            }

            available.sort((a, b) => a.priority - b.priority);
            let process = available[0];

            if (process.id !== lastProcessId) {
                if (ganttChart.length > 0) {
                    ganttChart[ganttChart.length - 1].endTime = currentTime;
                }
                ganttChart.push({
                    processId: process.id,
                    startTime: currentTime,
                    endTime: currentTime + 1
                });
                lastProcessId = process.id;
            }

            process.remainingTime--;
            currentTime++;
            ganttChart[ganttChart.length - 1].endTime = currentTime;

            if (process.remainingTime === 0) {
                completedCount++;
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
    }

    return { processes: completedProcesses, ganttChart };
};

export default priority;
