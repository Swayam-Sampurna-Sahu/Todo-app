import taskModel from "../model/taskModel.js";

const addTask=async(req,res)=>{
    try {
        const task=new taskModel({
            title:req.body.title,
            type:req.body.type,
            starttime:req.body.starttime,
            endtime:req.body.endtime
        })
        await task.save()
        res.json({success:true,message:"Task Added"})
    } catch (error) {
        console.log(error)
        res.json({success:false,message:"Error"})
    }
}

const listTask=async(req,res)=>{
    try {
        const tasks=await taskModel.find({})
        res.json({success:true,data:tasks})
    } catch (error) {
        console.log(error)
        res.json({success:false,message:"Error"})
    }
}

const removeTask=async(req,res)=>{
    try {
        const task=await taskModel.findById(req.body.id)
        await taskModel.findByIdAndDelete(req.body.id)
        res.json({success:true,message:"Task Removed"})
    } catch (error) {
        console.log(error)
        res.json({success:false,message:"Error"})
    }
}

export {addTask,listTask,removeTask}