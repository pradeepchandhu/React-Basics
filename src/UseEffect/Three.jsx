import react , {useEffect, useState} from "react";

export default function Three(){
    const [count,setCount]=useState(0);
    const [count1,setCount1]=useState(0);
    useEffect(()=>{
        console.log("api called with selected dependency")
    },[count])

    return(
        <>
        <h2>Count:{count}</h2>
        <button onClick={()=>{setCount(count+1)}}>Inc</button>

        <h2>Count:{count1}</h2>
        <button onClick={()=>{setCount1(count1-1)}}>Dec</button>


        </>
    )


}