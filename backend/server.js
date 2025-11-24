import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import schedulingRoutes from './schedulingRoutes.js';

const app = express();
const PORT = process.env.PORT || 8000;

app.use(cors());
app.use(bodyParser.json());

app.use('/api', schedulingRoutes);

app.get('/', (req, res) => {
    res.send('CPU Scheduling Visualizer Backend is running');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
