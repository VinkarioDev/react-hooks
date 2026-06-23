import { useRef } from "react"

export const HookState16 = () => {
    const valor = useRef(10)
    function adicionar() {
        valor.current += 1
        console.log(valor.current)
    }
    return (
        <>
            <p> valor:{valor.current }</p>
            <button onClick={adicionar}>Incremento</button>

        </>
    )
}