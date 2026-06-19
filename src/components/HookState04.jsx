import "./HookState04.css";
import { HookState04a } from "./HookState04a";

export const HookState04 = () => {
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
      <HookState04a  unidade={1} valorSoma={"+1"} valorSub={"-1"} />
      <HookState04a  unidade={5} valorSoma={"+5"} valorSub={"-5"} />
      <HookState04a  unidade={10} valorSoma={"+10"} valorSub={"-10"} />
    </>
  );
};
