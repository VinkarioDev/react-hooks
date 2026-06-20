import { useState } from "react";
import { HookState05a } from "./HookState05a";

export const HookState05 = () => {
  const [valor, setValor] = useState(0);
  return (
    <>
      <h1>Exercicio 05 UseState</h1>
      <ul>
        <li>Criar um Componente pai que vai apresentar um UseState</li>
        <li>Criar um componente filho e renderiza-lo no componente pai</li>
        <li>Criar um botao que atualiza o useState do componente pai</li>
      </ul>
      <p>Valor: {valor}</p>
      <HookState05a funcao={() => setValor(() => valor + 1000)} />
    
    </>
  );
};
