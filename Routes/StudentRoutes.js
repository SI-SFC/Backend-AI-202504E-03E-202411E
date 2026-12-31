import express from 'express'
import { 
    CreateStudent,
    DeleteStudent,
    GetStudentById,
    GetStudents, 
    UpdateStudent
    } from '../Controllers/StudentController.js';

const StudentRoutes = express.Router();

StudentRoutes.get("/students",GetStudents);
StudentRoutes.post("/students",CreateStudent);
StudentRoutes.get("/students/:id",GetStudentById);
StudentRoutes.delete("/students/:id",DeleteStudent);
StudentRoutes.put("/students/:id",UpdateStudent);

export default StudentRoutes;