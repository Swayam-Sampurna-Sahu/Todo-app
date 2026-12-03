import express from "express"
import cors from "cors"
import 'dotenv/config'
import { connectDB } from "./config/db.js"
import userRouter from "./routes/userRoute.js"
import taskRouter from "./routes/taskRoute.js"

const app=express()
const port=3000

app.use(express.json())
app.use(cors())

connectDB()

app.use("/api/user",userRouter)
app.use("/api/task",taskRouter)

app.get("/",(req,res)=>{
    res.send("API Working")
})

app.listen(port,()=>{
    console.log(`Server started at http://localhost:${port}`)
})