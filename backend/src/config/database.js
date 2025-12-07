const mongoose = require("mongoose")
const connectDb=async()=>{
    try{
       await mongoose.connect(process.env.MONGODB)
       console.log("Database connected")

    }catch(error){
        console.error(error)
        process.exit(1)
    }
}
module.exports=connectDb