import { useState } from "react";

export const HookState04a = ({valorSoma,valorSub,unidade}) => {
  const [valor, setValor] = useState(0);

  return (
    <>
      <div className="layout">
        <div className="op">
          <p>{valor}</p>
          <div className="buttons">
            <button onClick={() => setValor(() => valor + unidade)}>{valorSoma}</button>
            <button onClick={() => setValor(() => valor - unidade)}>{valorSub}</button>
          </div>
        </div>
      </div>
    </>
  );
};
