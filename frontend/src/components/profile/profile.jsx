import { useEffect, useState } from "react";
import { replace, useNavigate } from "react-router-dom";

export function Profile({id}){
    const navigate= useNavigate()
    const [user,setUser]=useState(null)
   useEffect(()=>{
    const getUser=async()=>{
         const res= await fetch(`http://localhost:8080/api/${id}`)
            const data = await res.json()
            if(res.ok){
                setUser(data.user)
            }
            else{
                alert(data.messaage)
            }
    }
    getUser()
   })
   return(<>
   <div className="profile-container">
    {user? <div>
        <header>{user.name}</header>
        <p>{user.email}</p>
        <button>Update profile</button>
        <button onClick={()=>navigate("/",replace)}>Log out</button>
    </div>:""}

   </div>
   </>)
}