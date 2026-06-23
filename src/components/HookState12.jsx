import { useState } from "react"
import { HookStateA } from "./HookState12a"
import { HookStateB } from "./HookState12b"

export const HookState12 = () => {
    const [component, setComponent] = useState(false)
    const textButton = component ? "Renderiza B" : "Renderiza A"
    return (
        <>
            <h3>Renderização Condicional</h3>
            <ul style={{ textAlign: "left" }}>
                <li>Criar um componente que vai apresentar condicionalmente um componente A ou B no seu interior.</li>
                <li>A apresentação do componente A ou B deve ser controlada pelo click de um botão.</li>
            </ul>
            <hr />
            <button onClick={() => setComponent(!component)}>{textButton}</button>
            {
                component ? <HookStateA/> : <HookStateB/>

            }
            <p>{component}</p>
        </>
    )
}