# CPU Scheduling Visualizer

A web-based application to visualize various CPU scheduling algorithms. This project consists of a Node.js/Express backend and a React (Vite) frontend.

## Project Structure

- `backend/`: Node.js server handling scheduling logic.
- `frontend/vite-project/`: React application for the user interface.

## Setup Instructions

### Prerequisites

- Node.js installed on your machine.

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm run dev
   ```
   The server will run on `http://localhost:5000` (or the port defined in your environment).

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend/vite-project
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   Open your browser and visit the URL shown in the terminal (usually `http://localhost:5173`).

## Features

- Visualize CPU scheduling algorithms (e.g., FCFS, SJF, Round Robin, SRTF, MLQ, MLFQ).
- Interactive Gantt chart.
- Input custom process data.
