import React, { useState } from "react";
import Child from "./Child";
export default function Parent(){
    const [name,setName]=useState("Chandhu")

    return(
        <>
        <h2>from Parent {name}</h2>
        <Child cname={name}/>
        </>
    )
}