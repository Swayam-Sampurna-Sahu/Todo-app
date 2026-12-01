import express from "express"
import 'dotenv/config'
import { connectDB } from "./config/db.js"
import userRouter from "./routes/userRoute.js"

const app=express()
const port=8000

app.use(express.json())

connectDB()

app.use("/api/user",userRouter)

app.get("/",(req,res)=>{
    res.send("API Working")
})

app.listen(port,()=>{
    console.log(`Server started at http://localhost:${port}`)
})