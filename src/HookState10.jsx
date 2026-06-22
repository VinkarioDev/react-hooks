import { useState } from "react"

export const HookState10 = () => {
   
    const [op, setOp] = useState('op1')
    return (
        <>
            <ul style={{ listStyle: 'none' }}>
                <li>Selecionar uma opção num select (com 3 opções)</li>
                <li>Apresentar o componente correspondente</li>
            </ul>

            <select onChange={(e)=>setOp(e.target.value)} >
                <option value="op1">OPÇÃO 1</option>
                <option value="op2">OPÇÃO 2</option>
                <option value="op3">OPÇÃO 3</option>
            </select >
           {op === "op1" && <p>PARAGRAFO 1</p>}
           {op === "op2" && <p>PARAGRAFO 2</p>}
           {op === "op3" && <p>PARAGRAFO 3</p>}
           

        </>
    )
}