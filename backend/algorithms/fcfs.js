const fcfs = (processes) => {
    // Sort processes by arrival time
    let sortedProcesses = [...processes].sort((a, b) => a.arrivalTime - b.arrivalTime);
    
    let currentTime = 0;
    let ganttChart = [];
    let completedProcesses = [];

    sortedProcesses.forEach(process => {
        if (currentTime < process.arrivalTime) {
            currentTime = process.arrivalTime;
        }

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
    });

    return { processes: completedProcesses, ganttChart };
};

export default fcfs;
