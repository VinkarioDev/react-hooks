import { useState } from "react";

export const HookState02 = () => {
  const [valor, setValor] = useState(0);

  function aumentar() {
    setValor((v) => v + 1);
  }

  function diminuir() {
    setValor((v) => v - 1);
  }

  function diminuirValor(a){
    setValor(v => v -a)
  }
  return (
    <>
      <h4>useState</h4>
      <p>{valor}</p>
      <button onClick={diminuir}>Diminuir</button>
      <button onClick={aumentar}>Aumentar</button>
      <button onClick={()=>{diminuirValor(10)}}>-10</button>
    </>
  );
};
