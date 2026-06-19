import { useState } from "react";

export const HookState03 = () => {
  const [valor, setValor] = useState(0);
  const [valor1, setValor1] = useState(0);

  return (
    <>
      <h4>useState - Exercicio 1</h4>
      <p>
        O resultado de {valor} x {valor1} = {valor * valor1}
      </p>
      <button onClick={() => setValor(() => valor - 1)}>- Valor1</button>
      <button onClick={() => setValor(() => valor + 1)}>+ Valor1</button>

      <button onClick={() => setValor1(() => valor1 - 1)}>- Valor2</button>
      <button onClick={() => setValor1(() => valor1 + 1)}>+Valor2</button>
    </>
  );
};
