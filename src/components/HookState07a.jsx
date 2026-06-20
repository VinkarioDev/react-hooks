export const HookState07a = ({ textInc, textDec, funcaodec, funcaoinc }) => {
  return (
    <>
      <button onClick={funcaoinc}>{textInc}</button>
      <button onClick={funcaodec}>{textDec}</button>
    </>
  );
};
