import { useState,useEffect } from "react";
import './TaskPop.css'
import axios from "axios";
import {toast} from "react-toastify"

const TaskPop=()=>{
    const url="http://localhost:3000"
    const [data,setData]=useState({
        title:"",
        type:"",
        starttime:"",
        endtime:""
    })

    const onChangeHandler=(event)=>{
        const name=event.target.name;
        const value=event.target.value;
        setData(data=>({...data,[name]:value}))
    }

    const onSubmitHandler=async(event)=>{
        event.preventDefault()

        const formData=new FormData()
        formData.append("title",data.title)
        formData.append("type",data.type)
        formData.append("starttime",data.starttime)
        formData.append("endtime",data.endtime)

        const response=await axios.post(`${url}/api/task/add`,formData)
        if(response.data.success){
            setData({
                title:"",
                type:"",
                starttime:"",
                endtime:""
            })
            toast.success(response.data.message)
        }else{
            toast.error(response.data.message)
        }
    }

    return(
        <div className="add">
            <form onSubmit={onSubmitHandler}>
                <div className="add-title">
                    <p>Title: </p>
                    <input type="text" onChange={onChangeHandler} value={data.title} placeholder="Enter title"/>
                </div>
                <div className="add-type">
                    <p>Type: </p>
                    <input type="text" onChange={onChangeHandler} value={data.type} placeholder="Enter type"/>
                </div>
                <div className="add-start">
                    <p>Title: </p>
                    <input type="text" onChange={onChangeHandler} value={data.starttime} placeholder="Enter starting time"/>
                </div>
                <div className="add-end">
                    <p>Title: </p>
                    <input type="text" onChange={onChangeHandler} value={data.endtime} placeholder="Enter ending time"/>
                </div>
                <button type="submit">ADD TASK</button>
            </form>
        </div>
    )
}
export default TaskPop