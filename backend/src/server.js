import express from 'express';
import dotenv from 'dotenv';

const app = express();

app.get("/api/health", (req, res) => {
    res.status(200).json({message: "Success"});
})

app.listen(3000, () => console.log('Server is running on port 3000'));