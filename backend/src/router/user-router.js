const express=require("express")
const {register,login, getUserById, updateUser} = require("../controllers/user-controller")
const user_router =express.Router()
user_router.post("/",register)
user_router.post("/login",login)
user_router.get("/:id",getUserById)
user_router.put("/:id",updateUser)
module.exports=user_router