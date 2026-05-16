import react, { useEffect, useState } from "react"

export default function One(){
    
    const[count,setCount]=useState(0);
    useEffect(()=>{
        console.log("api called from first without using dependency")
    });
    return(
        <>
        <h2>Count:{count}</h2>
        <button onClick={()=>setCount(count+1)}>update</button>
        </>
    )
}

