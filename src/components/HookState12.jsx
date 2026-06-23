import { useState } from "react"

export const HookState12 = () => {
    const [component,setComponent] = useState(false)
    const render = component? <p>Componente A</p> : <p>Componente B</p>
    const textButton = component? "Renderiza B" : "Renderiza A"
    return (
        <>
            <h3>Renderização Condicional</h3>
            <ul style={{ textAlign: "left" }}>
                <li>Criar um componente que vai apresentar condicionalmente um componente A ou B no seu interior.</li>
                <li>A apresentação do componente A ou B deve ser controlada pelo click de um botão.</li>
            </ul>
            <hr />
            <p>{render}</p>
            <button onClick={()=>setComponent(!component)}>{textButton}</button>
        </>
    )
}