import { useState } from "react"
import "./register.css"
import { Link, useNavigate } from "react-router-dom"
export function Register(){
     const [name,setName]=useState("")
    const navigate = useNavigate()
    const [email,setEmail]=useState("")
    const [password,setPassword]=useState("")
    const handleSubmit=async(e)=>{
        e.preventDefault()
       try{
         const user= {name,email,password}
        const res= await fetch(`http://localhost:8080/api`,{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify(user)
        })
        const data = await res.json()
        if(res.ok){
            alert(data.message)
            navigate(`/home/${data.user._id}`)
            localStorage.setItem("userId",data.user._id)
        }
        else{
            alert(data.message)
            return
        }
       }catch(error){
        console.log(error)
        alert("Something went wrong")
        return
       }
    }
    return(<>
    <div className="signup-container">
        <h1>Welcome to MA-TD Todo-list</h1>
        <h4>Where you can always remember to do your tasks </h4>
        <div className="signup-content">
            <form onSubmit={handleSubmit}>
                <div id="signup-name">
                    <label htmlFor="">Name</label>
                    <input type="text" name="name"  onChange={e=>setName(e.target.value)} value={name} required />
                </div>
                <div id="signup-email">
                    <label htmlFor="">Email</label>
                    <input type="email" name="email" onChange={e=>setEmail(e.target.value)} value={email} required/>
                </div>
                <div id="signup-password">
                    <label htmlFor="">Password</label>
                    <input minLength={8} type="password" name="password"  onChange={e=>setPassword(e.target.value)} value={password} required />
                </div>
                <button type="submit">Create account</button>
                <p>Already have a account?<Link to={"/"}>Log in</Link></p>
            </form>
        </div>

    </div>
    </>)
}