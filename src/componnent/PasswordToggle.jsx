import { useState } from "react";

export default function PasswordToggle(){
    const [password , setpassword]= useState("")
    const [showpassword , setshowpassword]=useState(false)
function clickhandel(){
setshowpassword(!showpassword)
}
    return(
       <div>
         <input 
        type={showpassword ? "text" : "password"}
        value={password}
        onChange={(e)=> setpassword(e.target.value)}
         />
        <button onClick={clickhandel}>
            {showpassword ? "🙈 Hide" : "👀 Show"}
        </button>
       </div>
    )
    
}