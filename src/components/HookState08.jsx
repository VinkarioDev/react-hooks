import { useState } from "react"

export const Hookstate08 = () => {

    const [cliente, setCliente] = useState({
        nome: "",
        sobrenome: "",
        cidade: "",
        email: ""
    })
    return (
        <>
            <p>Criar um componnete que contém um objeto cliente com as seguintes propriedades <br />
                {`{
                nome: " "
                apelido:" "
                cidade:" "
                email:" "
            }`}
                O componente tem que ter 4 botoes
                cada botao altera o valor de cada uma das propriedades individualmente
                Os valores devem ser apresentados.

            </p>
            <hr />
            <ul>
                <li>NOME:{cliente.nome}</li>
                <li>SOBRENOME:{cliente.sobrenome}</li>
                <li>CIDADE:{cliente.cidade}</li>
                <li>EMAIL:{cliente.email}</li>
            </ul>
            <hr />
            <button onClick={() => {
                const c = { ...cliente }
                c.nome = "Flávio"
                setCliente(c)
            }}>Nome</button>
            <button onClick={() => setCliente({ ...cliente, sobrenome: "Caça Rato" })} >Sobrenome</button>
            <button onClick={() => setCliente({ ...cliente, cidade: "Abreulandia" })}>Cidade</button>
            <button onClick={() => setCliente({ ...cliente, email: "flaviocacarato@gmail.com" })}>Email</button>
        </>
    )
}