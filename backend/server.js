const express = require("express")
const dotenv = require("dotenv")
const cors = require("cors")
const connectDb = require("./src/config/database")
const user_router = require("./src/router/user-router")
const task_router = require("./src/router/task-router")
const app = express()
//Middlewares
app.use(express.json())
app.use(cors())
dotenv.config()
//data base
connectDb()
//Routers
app.use("/api", user_router)
app.use("/api/task",task_router)

app.listen(process.env.PORT,()=>{
    console.log(`Server is running on ${process.env.PORT}`)
})
