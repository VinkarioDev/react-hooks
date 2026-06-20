import { useState } from "react";
import { HookState6a } from "./HookState06a";

export const HookState06 = () => {
  const [valor, setValor] = useState(0);
  const [valor1, setValor1] = useState(0);

  return (
    <>
      <ul>
        <li>
          Um componente pai vai receber atualização de dois componentes filhos
        </li>
        <li>
          Esses componentes filhos sao instancias do mesmo componente contador
          (inc e dec)
        </li>
        <li>
          No componente pai, vai ser apresentado o resultado da adicao dos
          valores controlados pelos dois componentes filhos
        </li>
      </ul>
      <HookState6a
        funcaodec={() => setValor(() => valor - 5)}
        funcaoinc={() => setValor(() => valor + 5)}
        textInc={"+5"}
        textDec={"-5"}
      />
      <HookState6a
        funcaodec={() => setValor1(() => valor1 - 10)}
        funcaoinc={() => setValor1(() => valor1 + 10)}
        textInc={"+10"}
        textDec={"-10"}
      />
      <p>
        {valor} + {valor1} = {valor + valor1}
      </p>
    </>
  );
};
