import React, { useEffect, useState } from "react";

export default function Fetch(){
    const [users,setUsers] =useState([]);

    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
        .then(res=>res.json())
        .then(data=>setUsers(data))
    },[])
    return(
        <>
        <div>
            <div>
                {users.map(user=>{
                    return <h3 key={user.id}>{user.name}</h3>
                    
                })}
            </div>
        </div>
        </>
    )
}