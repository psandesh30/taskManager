import express from "express"
import connectDB from "./src/connectDB/connectDB.js";
import userRouter from "./src/router/userRouter.js";
const app = express()

const port = 3000;

app.use(express.json())

connectDB();


app.listen(port,()=>{
    console.log(`Server is runnoing on the port ${port}`)
})

app.use("/user",userRouter);