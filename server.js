import express from 'express'
import dbconnection from './database/dbconnection.js';
import mongoose from 'mongoose';

const app = express();

app.use(express.json());

const studentschema = mongoose.Schema({
    Name: String,
    Age: Number,
    City: String
}, {timestamps: true});

const StudentModel = mongoose.model("Students",studentschema);

app.get("/",(req,res)=>{
    res.send("Welcome to my Server")
})

app.get("/students",async (req,res)=>{
    const students = await StudentModel.find()
    res.json(students)
})

app.post("/students",async(req,res)=>{
    const student = await StudentModel.create({ 
        Name: req.body.Name,
        Age: req.body.Age,
        City: req.body.City 
    })
    if(!student){
        res.status(404).json({message: "Student Adding Failed"})
    }
    res.json({message:"Student Added Successfully",student})
})

dbconnection()

app.listen(5000,()=>{
    console.log("Server is Running on Port: 5000")
})