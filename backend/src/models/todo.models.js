import mongoose from "mongoose";

const todoSchema = new mongoose.Schema(
    {
        TodoName:{
            type:String,
            required:true,
        },
        complete:{
            type:Boolean,
            required:true,
        },
        createdBy:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
            required:true,
        },   
    },
    {
        timestamps:true,
    }
)

export const Todo = mongoose.model("Todo",todoSchema)