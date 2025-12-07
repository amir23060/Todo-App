const Task = require("../model/task-model")
const createTask=async(req,res)=>{
   try{
     const {title,note,progress,createdAt,dueAt,userId,category}=req.body
     const task = new Task({title,note,progress,createdAt,dueAt,userId,category})
     await task.save()
     res.status(201).json({message:"Task created",task})
   }catch(error){
    res.status(500).json({message:"Server error"})
    console.error(error)
   }

}
const getTasks=async(req,res)=>{
   try{
     const userId= req.params.id
     const tasks= await Task.find({userId})
     if(!tasks){
        return res.status(404).json({message:"No tasks added yet"})
     }
     res.status(200).json({message:"Tasks found",tasks})
   }catch(error){
    res.status(500).json({message:"Server error"})
    console.error(error)
   }


}
const updateProgress=async(req,res)=>{
   try{
      const {progress}=req.body
      const id= req.params.id
const task = await Task.findById(id);
      if(!task){
        return res.status(404).json({message:"task not found"})
      }
      if(task.progress === "Completed"){
        return res.status(400).json({message:"Task already competed"})
      }
      task.progress= progress
      await task.save()
      res.status(200).json({message:"Progress updated", task})

   }catch(error){
    res.status(500).json({message:"Server error"})
    console.error(error)
   }
}
const findTaskById=async(req,res)=>{
   try{
      const {id}= req.params
      const task = await Task.findById(id)
      if(!task){
       return  res.status(400).json({message:"Task not found"})
      }
      res.status(200).json(task)

   }catch(error){
    res.status(500).json({message:"Server error"})
    console.error(error)
   }
}
const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Task.findByIdAndDelete(id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json({ message: "Task deleted!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
const updateAll=async(req,res)=>{
   try{
      const {id}= req.params
      const {title,category,note,dueAt}=req.body
      const task=await Task.findByIdAndUpdate(id,{title,category,note,dueAt})
      res.status(200).json({message:"Task updated", task})

   } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
}
module.exports={getTasks,createTask,updateProgress,findTaskById,deleteTask,updateAll}