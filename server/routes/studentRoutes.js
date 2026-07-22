const express=require('express');
const router=express.Router();
const c=require('../controllers/studentController');
router.get('/',c.getStudents);
router.post('/',c.createStudent);
module.exports=router;