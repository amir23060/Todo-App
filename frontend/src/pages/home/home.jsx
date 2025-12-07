import { useState } from "react"
import "./home.css"
import { useEffect } from "react"
import { useParams } from "react-router-dom"
import { PostTasks } from "../post/post-task"
import { GetTasks } from "../../tasks/get-task/get-task"
import { Navbar } from "../../components/navbar"


export function Home(){
    const[user,setUser]=useState(null)
    const[tasks,setTasks]=useState(null)
    const [show,setShow]=useState(false)

    const userId = localStorage.getItem("userId")
    const {id}=useParams()
    useEffect(()=>{
        const getuser =async()=>{
           try{
             const res= await fetch(`http://localhost:8080/api/${id}`)
            const data = await res.json()
            if(res.ok){
                console.log(data.message)
                setUser(data.user)
                localStorage.setItem("name",data.user.name)
            }
            else{
                alert(data.message)
                return
            }
           }catch(error){
            console.error(error)
            return
           }
        }
        getuser()
    },[id])
        const loadTasks = async () => {
        try {
            const res = await fetch(`http://localhost:8080/api/task/gettasks/${id}`);
            const data = await res.json();
            if (res.ok) setTasks(data.tasks);
        } catch (error) {
            console.error(error);
        }
    };

    // Load tasks at first render
    useEffect(() => {
        loadTasks();
    }, [id]);

    return(<>
<Navbar name={user?user.name :"LOADING..." } />
   <div className="container">
  
    <GetTasks tasks={tasks} onTaskAdded={loadTasks} userId={id}/>
    <button id="button" onClick={()=> setShow(!show)}>Add task</button>
    {show && <PostTasks id={id} setShow={setShow} onTaskAdded={loadTasks}/>}
   </div>
      
    </>)
}