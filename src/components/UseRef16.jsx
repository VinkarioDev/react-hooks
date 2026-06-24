import { useRef } from "react"

export const UseRef16 = () => {
    const valor = useRef(10)
    function adicionar() {
        valor.current += 1
        console.log(valor.current)
    }
    return (
        <>
            <p> valor:{valor }</p>
            <button onClick={adicionar}>Incremento</button>

        </>
    )
}