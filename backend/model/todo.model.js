import mongoose from "mongoose";

const todoSchema =new mongoose.Schema({
    text:{
        type:String,
        reqiured:true
    },
    completed:{
        type:Boolean,
        reqiured:true
    }
})

const Todo =mongoose.model("Todo",todoSchema)
export default Todo;