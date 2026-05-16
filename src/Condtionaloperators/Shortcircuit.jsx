import React,{useState} from "react";
export default function Shortcircuit(){
    const [age,setAge]=useState(18)

    return(
        <>
        <div>
            <h1>{age>=18 && <div>Eligible</div>}</h1>
        </div>
        </>
    )
}