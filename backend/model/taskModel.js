import mongoose from "mongoose";

const taskSchema=new mongoose.Schema({
    title:{type:String,required:true},
    type:{type:String,required:true},
    starttime:{type:String,required:true},
    endtime:{type:String,required:true}
},{timestamps:true})

const taskModel=mongoose.models.task || mongoose.model("tasks",taskSchema)
export default taskModel