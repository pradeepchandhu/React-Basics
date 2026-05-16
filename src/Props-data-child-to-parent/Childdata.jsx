import React from "react";


export default function Childdata({cname,chandleMsg}){
    return(
        <>
        <h2>from child {cname}</h2>
        <button onClick={()=>chandleMsg("Pradeep")}>update</button>
        </>
    )
}