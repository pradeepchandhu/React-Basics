import React,{useState,useEffect} from "react";

export default function Fetchserver(){
    const [users,setUsers]=useState([]);

    useEffect(()=>{
        fetch("http://localhost:3001/users")
        .then(res=>res.json())
        .then(data=>setUsers(data))
    },[])
    return(
        <>
        <div>
            <div>
                {users.map(user=>{
                    return <h3 key={user.id}>{user.name}  {user.age}</h3>
                })}
            </div>
        </div>
        
        </>
    )
    
}