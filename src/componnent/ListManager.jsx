import { useState } from "react";

export function ListManager(){
    const [items , setitem]=useState([])
    const [inputvalue , setinputvalue]=useState("")

function clickadd(){
    if(inputvalue.trim() !== ""){
        setitem(
            [...items ,inputvalue])
            setinputvalue("")
        
    }
}
function clickdel (index){
    const newitems = items.filter((_ , i)=> i !== index)
    setitem(newitems)
}
    return(
<div>
    <h2>add item</h2>
    <input type="text" 
    value={inputvalue}
    onChange={(e)=>setinputvalue(e.target.value)}/>
    <button onClick={clickadd}>add</button>
<ul>
    {items.map((item , index)=>(
        <li key={index}>{item}{"  "}
        <button onClick={()=>clickdel(index)}>delete</button></li>
    ))}
</ul>

</div>

    )
    
}