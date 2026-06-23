import { useState } from "react"

export const HookState14 = () => {
    const [text, setText] = useState("")
    const [dados, setDados] = useState([])

    function inserirDados() {
        setDados(prev => [...prev, text])
        setText("")
    }
    return (
        <>
            <h3>Data Input</h3>
            <input value={text} onChange={(e) => setText(e.target.value)} type="text" />
            <button onClick={inserirDados}>Inserir</button>
            <ul>
                {
                    dados.map((data, index) => (
                        <li key={index}>{data}</li>
                    ))
                }
            </ul>
        </>
    )
}