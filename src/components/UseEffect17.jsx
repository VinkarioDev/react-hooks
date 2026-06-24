import { useEffect, useState } from "react"

export const UseEffect = () => {
    const [valor, setValor] = useState(0)
    const [nome,setNome] = useState([])
    function incremento() {
        setValor(valor + 1)
    }

    function alteraNome(){
        setNome("Rogerio")
    }
    useEffect(()=>{
        console.log("componente iniciado")

    },[])

    useEffect(()=>{
        console.log('Valor Alterado')
    },[valor])

    useEffect(()=>{
        console.log("Executado quando nome é setado")
    },[nome])


    return (
        <>
            <h3>UseEffect 01</h3>
            <button onClick={incremento}>+1</button>
            <p>{valor}</p>

            <button onClick={alteraNome}>setar nome</button>
            <p>{nome}</p>

        </>
    )
}