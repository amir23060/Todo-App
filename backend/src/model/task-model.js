const mongoose =require("mongoose")
const taskSchema = mongoose.Schema({
    title:String,
    note:String,
    progress:String,
    createdAt:Date,
    dueAt:Date,
    userId:String,
    category:String
})
module.exports= mongoose.model("Task",taskSchema)