import React,{useState} from "react";
export default function Elementtext(){
    const [age,setAge]=useState(18)
    let text;
    if(age>18){
        text= <div><h1>Eligible</h1></div>
    }
    {
        text= <div><h1> Not Eligible</h1></div>
    }
    return(<>
    <div>
        {text}
    </div>
    </>)
}