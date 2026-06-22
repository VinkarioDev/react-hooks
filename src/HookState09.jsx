import { useState } from "react"

export const HookState09 = () => {
    const [login, setLogin] = useState(false)
    const logado = login ? "Usuário Logado!" : "Usuário Desconectado!"
    const valueButton = login ? "Desconectar" : "Conectar"
    const estiloP = login? "Green" : "red"
    return (
        <>
            <ul style={{ listStyle: "none" }}>
                <li>Apresentar um paragrafo com "Usuário Logado!"</li>
                <li>Um botão vai controlar se o usuário esta logado ou não (fake)</li>
                <li>Alterando o valor de um state</li>
            </ul>
            <p style={{backgroundColor:estiloP, color:"#fff"}} >{logado}</p>
            <button onClick={() => {
                setLogin(!login)

            }}>{valueButton}</button>
            
        </>
    )
}

