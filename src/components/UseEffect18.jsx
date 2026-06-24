import { useEffect, useRef, useState } from "react"

export const UseEffect18 = () => {
    const [valor, setValor] = useState(0)
    const renderInicial = useRef(true)

    function aumentaValor() { setValor(valor + 1) }

    useEffect(() => {

        renderInicial.current ? renderInicial.current = false : console.log("Componente renderizado")
    }, [valor])
    return (
        <>
            <h3>useEffect</h3>
            <button onClick={aumentaValor}>Incrementa</button>
            <p>{valor}</p>
        </>
    )
}