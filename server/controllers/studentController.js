const Student=require('../models/Student');
const students=[];
exports.getStudents=(req,res)=>res.json(students);
exports.createStudent=(req,res)=>{
const {id,name,email}=req.body;
students.push(new Student(id,name,email));
res.json({message:'Student Created'});
};