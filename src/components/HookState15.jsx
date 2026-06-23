import { useState } from "react"

export const HookState15 = ()=>{
    const [number,setNumber] = useState(0)
    console.log(number)
    return(
        <>
        <h3>UseRef</h3>
        <button onClick={()=>setNumber((prev)=>prev+1)}>+1</button>
        <p>{number}</p>
    
        </>
    )
}