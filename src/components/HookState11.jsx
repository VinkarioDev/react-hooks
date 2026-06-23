import { useState } from "react"
import "./HookState11.css"
export const HookState11 = () => {
    const [theme, setTheme] = useState(false)
    const textBtn = theme ? "Tema Gold" : "Tema Black"


    return (
        <>
            <h3>Change CSS Class</h3>
            <hr />
            <ul style={{ listStyle: 'none', textAlign: 'left' }}>
                <li>Temos um botão e um parágrafo</li>
                <li>O paragráfo tem uma classe CSS (paragrafo)</li>
                <li>Adicionalmente tem outra classe (ClassUm e ClassDois)</li>
                <span>A ideia é o botão alternar entre classUm e classDois, mantendo a classe paragráfo</span> <br />
                <br />
                <span>NOTA: <strong>Obviamente, o resultado da alternancia de classe deve refletir - se no aspecto visual do elemento</strong></span>
            </ul>
            <hr />

            <p className={theme ? "classUm" : "classDois"}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero mollitia maxime illo, aspernatur voluptate non, quasi unde error ratione, et doloribus corporis nulla dolore nemo nesciunt totam ex? Quas, corporis.</p>
            
            <button className={`"paragrafo"${theme ? "buttonBlack" : "buttonGold"}`} onClick={() => setTheme(!theme)}>{textBtn}</button>
        </>
    )
}