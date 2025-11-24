const sjf = (processes) => {
    let sortedProcesses = [...processes].sort((a, b) => a.arrivalTime - b.arrivalTime);
    let currentTime = 0;
    let ganttChart = [];
    let completedProcesses = [];
    let remainingProcesses = [...sortedProcesses];

    while (remainingProcesses.length > 0) {
        // Filter processes that have arrived by currentTime
        let availableProcesses = remainingProcesses.filter(p => p.arrivalTime <= currentTime);

        if (availableProcesses.length === 0) {
            // No process available, jump to next arrival time
            currentTime = remainingProcesses[0].arrivalTime;
            continue;
        }

        // Sort available processes by burst time
        availableProcesses.sort((a, b) => a.burstTime - b.burstTime);

        let process = availableProcesses[0];
        
        const startTime = currentTime;
        const endTime = startTime + process.burstTime;

        ganttChart.push({
            processId: process.id,
            startTime,
            endTime
        });

        const completionTime = endTime;
        const turnaroundTime = completionTime - process.arrivalTime;
        const waitingTime = turnaroundTime - process.burstTime;

        completedProcesses.push({
            ...process,
            completionTime,
            turnaroundTime,
            waitingTime
        });

        currentTime = endTime;
        
        // Remove completed process
        remainingProcesses = remainingProcesses.filter(p => p.id !== process.id);
    }

    return { processes: completedProcesses, ganttChart };
};

export default sjf;
