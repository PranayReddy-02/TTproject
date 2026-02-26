import axios from "axios"
import { useState } from "react"
function Reg(){
    const[data,setdata]=useState(
        {
            username:"",
            email:"",
            password:""
        }
    )
    const changeName = (e)=>
    {
        setdata({...data,[e.target.name]:e.target.value})
    }
    const submit= async()=>
    {
        try{
            //const res = await axios.post("http://localhost:8080/reg",data)
            const res = await axios.post("http://localhost:8080/reg",data)

            alert(res.data)
        }
        catch(xyz)
        {
            //alert(xyz.response.data)
            alert(xyz.response?.data || "Error")
        }
    }
    return(
        <>
        <h1>i am app</h1>
        <input onChange={changeName} name="username" placeholder="username"></input><br></br>
        <input onChange={changeName} name="email" placeholder="email"></input><br></br>
        <input onChange={changeName} name="password" placeholder="password"></input><br></br>
        <button onClick={submit}>submit</button>
        </>
    )
    }

export default Reg