import { useEffect, useState } from "react"

export const UseEffect = () => {
    const [valor, setValor] = useState(0)
    function incremento() {
        setValor(valor + 1)
    }
    useEffect(()=>{
        console.log("componente iniciado")

    },[])
    return (
        <>
            <h3>UseEffect 01</h3>
            <button onClick={incremento}>+1</button>
            <p>{valor}</p>

        </>
    )
}