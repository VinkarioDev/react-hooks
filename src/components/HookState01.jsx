import { useState } from "react";

export const HookState01 = () => {
  const [valor, setValor] = useState(0);

  function aumentar() {
    setValor((v) => v + 1);
  }

  function diminuir() {
    setValor((v) => v - 1);
  }
  return (
    <>
      <h4>useState</h4>
      <p>{valor}</p>
      <button onClick={diminuir}>Diminuir</button>
      <button onClick={aumentar}>Aumentar</button>
    </>
  );
};
