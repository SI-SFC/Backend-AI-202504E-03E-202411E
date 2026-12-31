import mongoose from "mongoose";

const studentschema = mongoose.Schema({
    Name: String,
    Age: Number,
    City: String
}, {timestamps: true});

const StudentModel = mongoose.model("Students",studentschema);

export default StudentModel;