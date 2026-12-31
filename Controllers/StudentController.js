import StudentModel from "../Models/StudentModel.js"

export const GetStudents = async (req,res)=>{
    const students = await StudentModel.find()
    res.json(students)
}
export const CreateStudent = async(req,res)=>{
    const student = await StudentModel.create({ 
        Name: req.body.Name,
        Age: req.body.Age,
        City: req.body.City 
    })
    if(!student){
        res.status(404).json({message: "Student Adding Failed"})
    }
    res.json({message:"Student Added Successfully",student})
}

export const GetStudentById = async (req,res)=>{
    const student = await StudentModel.findById(req.params.id);
    if(!student){
        res.status(404).json({message: "Student Not Found"})
    }
    res.json(student)
}

export const DeleteStudent = async (req,res)=>{
    const deletedStudent = await StudentModel.findByIdAndDelete(req.params.id);
    if(!deletedStudent){
        res.status(404).json({message:"Student Not Found"})
    }
    res.json({message:"Student Deleted Successfully",deletedStudent})
}

export const UpdateStudent= async (req,res)=>{
    const NewStudent = {
        Name: req.body.Name,
        Age: req.body.Age,
        City: req.body.City
    }
    const student = await StudentModel.findByIdAndUpdate(req.params.id,NewStudent);
    if(!student){
        res.status(404).json({message: "Student Not Found"})
    }
    res.json({message:"Student Updated Successfully",NewStudent})
}
