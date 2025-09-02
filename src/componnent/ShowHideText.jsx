import { useState } from "react"

export default function ShowHideText(){
const [visable , setvisable]= useState(true)
function clickhandeler(){
    setvisable(!visable)
}

    return(
       <div>
         
        {visable && <p>hello world</p>}
        <button onClick={clickhandeler}>
            {visable ? "hide" :"show"}
        </button>
       </div>
    )
}