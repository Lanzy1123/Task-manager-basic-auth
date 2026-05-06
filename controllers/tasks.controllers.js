const Task = require("../models/tasks.models.js")
const {body,
validationResult } = require("express-validator");

const getTasks = async(req,res)=>{
try {
    const tasks = await Task.find({});
    res.status(200).json(tasks);
    } catch(err) {
       res.status(500).json({message:err.message});
    }
}

const getTask = async(req,res)=>{
try {
    const {id} = req.params;
    const task = await Task.findById(id);
    if (!task) {
        return res.status(404).json("task Not found")
    }
    res.status(200).json(task);
    } catch(err) {
        res.status(500).json({ message : err.message })
    }
}

const createTask = async(req,res)=>{
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({errors : errors.array()})
    }
    try {
        
    const task =await Task.create(req.body);
    res.status(201).json(task);
    } catch(error) {
        res.status(500).json({message:"error creating Task","error" : error.message});
    }
}

const updateTask = async(req,res)=>{
    try{
        const {id} = req.params;
        const updatedTask = await Task.findByIdAndUpdate(id,{$set:req.body});
        
        
        if (!updatedTask) {
           return res.status(404).json({message:"Task Not Found !!"})
        }
        task = await Task.findById(id);
        res.status(200).json(task)
    } catch(err) {
        res.status(500).json({message:err.message})
    }
}

const deleteTask = async(req,res)=>{
try{
    const {id} = req.params;
    const task = await Task.findByIdAndDelete(id);
    
    if (!task) {
        return res.status(404).json({message:"task not found"})
    }
    res.status(200).json("Task deleted sucessfully");
    } catch(err) {
        res.status(500).json({message:"failed to delete"})
    }
}

module.exports = {
getTasks,getTask,
createTask,updateTask,
deleteTask
}