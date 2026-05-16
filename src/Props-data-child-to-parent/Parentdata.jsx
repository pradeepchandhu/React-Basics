import React,{useState} from "react";
import Childdata from "./Childdata";

export default function Parentdata(){
    const [name,setName]=useState("Chandhu")
    const handleMsg = (msg)=>{
        setName(msg)
    }
    return(
    <>
    <h2>data sent from child to parent {name}</h2>
    <Childdata cname={name} chandleMsg={handleMsg}/>
    </>
    )
}