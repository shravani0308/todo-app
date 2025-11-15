import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";

import todoRoutes from './routes/todo.routes.js'
import userRoutes from './routes/user.routes.js'

const app = express();

dotenv.config();

const PORT =process.env.PORT || 4001
const DB_URI =process.env.MONGODB_URI
//Database connection code
try{
await mongoose.connect(DB_URI)
 console.log("connected  to mongoDB");
}
catch(error){
console.log(error);
}

//routes
app.use(cors()); 
app.use(express.json());          // needed so req.body isn’t {}
app.use(express.urlencoded({ extended: true })); // optional if you accept form data

app.use("/todo",todoRoutes);
app.use("/user",userRoutes)

app.listen(PORT,()=>{
    console.log(`server is running  on port ${PORT}`)
})