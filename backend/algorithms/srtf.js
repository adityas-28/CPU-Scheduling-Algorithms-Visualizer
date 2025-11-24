const srtf = (processes) => {
    let remainingProcesses = processes.map(p => ({ ...p, remainingTime: p.burstTime }));
    let currentTime = 0;
    let ganttChart = [];
    let completedProcesses = [];
    let completedCount = 0;
    const n = processes.length;
    
    // Sort initially by arrival time to find the start
    remainingProcesses.sort((a, b) => a.arrivalTime - b.arrivalTime);

    let lastProcessId = -1;

    while (completedCount < n) {
        // Get processes that have arrived
        let availableProcesses = remainingProcesses.filter(p => p.arrivalTime <= currentTime && p.remainingTime > 0);

        if (availableProcesses.length === 0) {
            currentTime++;
            continue;
        }

        // Sort by remaining time
        availableProcesses.sort((a, b) => a.remainingTime - b.remainingTime);

        let process = availableProcesses[0];

        // Gantt Chart Logic
        if (process.id !== lastProcessId) {
            if (ganttChart.length > 0) {
                ganttChart[ganttChart.length - 1].endTime = currentTime;
            }
            ganttChart.push({
                processId: process.id,
                startTime: currentTime,
                endTime: currentTime + 1 // Placeholder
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

    return { processes: completedProcesses, ganttChart };
};

export default srtf;
