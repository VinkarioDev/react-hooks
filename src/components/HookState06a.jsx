export const HookState6a = ({textInc,textDec,funcaoinc,funcaodec})=>{
    return(
        <>
        <button onClick={funcaoinc}>{textInc}</button>
        <button onClick={funcaodec}>{textDec}</button>
        </>
    )
}