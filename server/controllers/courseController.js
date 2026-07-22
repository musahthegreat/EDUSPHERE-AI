const Course=require('../models/Course');
const courses=[];
exports.getCourses=(req,res)=>res.json(courses);
exports.createCourse=(req,res)=>{
const {id,title,instructor}=req.body;
courses.push(new Course(id,title,instructor));
res.json({message:'Course Created'});
};