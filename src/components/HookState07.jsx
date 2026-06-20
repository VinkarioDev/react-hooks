import { useState } from "react";
import { HookState07a } from "./HookState07a";

export const HookState07 = () => {
  const [valor, setValor] = useState([10, 100, 1000]);
  function atualizaValor(index, unidade) {
    const newArray = [...valor];
    newArray[index] += unidade;
    setValor(newArray);
  }

  return (
    <>
      <ul>
        <li>
          Um componente pai tem 3 componentes de inc e dec (a mesma instancia)
        </li>
        <li>
          O componente pai tem um state que é um array de valores númericos
        </li>
        <li>
          Os tres valores do array deve ser apresentados no componentes pai
        </li>
      </ul>
      <h1>{valor[0]}</h1>
      <h1>{valor[1]}</h1>
      <h1>{valor[2]}</h1>
      <HookState07a
        funcaoinc={() => atualizaValor(0, 1)}
        funcaodec={() => atualizaValor(0, -1)}
        textDec={"-1[0]"}
        textInc={"+1[0] "}
      />
      <HookState07a
        funcaoinc={() => atualizaValor(1, 1)}
        funcaodec={() => atualizaValor(1, -1)}
        textDec={"-1 [1]"}
        textInc={"+1[1]"}
      />
      <HookState07a
        funcaoinc={() => atualizaValor(2, 1)}
        funcaodec={() => atualizaValor(2, -1)}
        textDec={"-1 [2]"}
        textInc={"+1[2]"}
      />
    </>
  );
};
