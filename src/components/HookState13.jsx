import { useState } from "react"

export const HookState13 = () => {
    const [state, setState] = useState("")
    return (
        <>
            <h3>Input Data</h3>
            <input onChange={(e) => {
                setState(e.target.value)
            }} type="text" />
            <p>{state}</p>
        </>
    )
}  