import express from 'express'
import dbconnection from './database/dbconnection.js';
import mongoose from 'mongoose';
import cors from 'cors';
import StudentRoutes from './Routes/StudentRoutes.js';
import UserRoutes from './Routes/UserRoutes.js';

const app = express();

app.use(express.json());
app.use(cors());
app.use("/api",StudentRoutes);
app.use("/auth",UserRoutes);

app.get("/",(req,res)=>{
    res.send("Welcome to my Server")
})


dbconnection()

app.listen(5000,()=>{
    console.log("Server is Running on Port: 5000")
})