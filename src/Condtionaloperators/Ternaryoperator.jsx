import React,{useState} from "react";

export default function Ternaryoperator(){
    const [age,setAge]=useState(18)
    return(
        <>
        <div>
            <h1>{age?<h1>Eligible</h1>: <h1>Not Eligible</h1>}</h1>
        </div>
        </>
    )
}