import { useState } from "react"

export default function LikeButton(){

const [like , setlike] = useState(false)
function clickhandeler (){
    setlike(!like)
}
    return(
        <button onClick={clickhandeler}>
            {like ? "❤️" : "🤍"}
        </button>
    )
}