import { useState } from "react";
import "./HookState04.css";

export const HookState04 = () => {
  const [valor, setValor] = useState(0);
  const [valor1, setValor1] = useState(0);
  const [valor2, setValor2] = useState(0);

  return (
    <>
      <h4>useState - Exercicio 4</h4>
      <p>
        Criar um componente que vai apresentar 3 contadores criados <br />
        a partir do mesmo componente <br />
        Apresentar esses componentes lado a lado <br />
        <ul>
          <li>
            O primeiro componente deve incrementar e decrementar de 1 em 1
          </li>
          <li>O segundo de 5 em 5</li>
          <li>O tereceiro de 10 em 10</li>
        </ul>
      </p>
      <hr />
      <div className="layout">
        <div className="op">
          <p>{valor}</p>
          <div className="buttons">
            <button onClick={() => setValor(() => valor + 1)}>+1</button>
            <button onClick={() => setValor(() => valor - 1)}>-1</button>
          </div>
        </div>

        <hr />
        <div className="op">
          <p>{valor1}</p>
          <div className="buttons">
            <button onClick={() => setValor1(() => valor1 + 5)}>+5</button>
            <button onClick={() => setValor1(() => valor1 - 5)}>-5</button>
          </div>
        </div>

        <hr />
        <div className="op">
          <p>{valor2}</p>
          <div className="buttons">
            <button onClick={() => setValor2(() => valor2 + 10)}>+10</button>
            <button onClick={() => setValor2(() => valor2 - 10)}>-10</button>
          </div>
        </div>
      </div>
      <hr />
    </>
  );
};
