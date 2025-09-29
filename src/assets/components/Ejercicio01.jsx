import { useState, useEffect } from "react";

/*
RECUERDA:
TRES COMPONENTES
1. SALUDO
2. JUEGO
3. COLORES
FUNCIONALIDADES:
LOS TRES DEBEN ESTAR EN ASSETS/COMPONENTS
EL JUEGO DEBE TENER TRES BOTONES PARA VERIFICAR RENDIRSE O JUGAR
DEBEN MANDAR MENSAJE SEGÚN LOS BOTONES
*/

function Ejercicio01() {
    const colores = ['#001affff', '#00ff00ff', '#ff00ffff', '#00ffffff', '#ffa500ff']

    const [colorBoton, setColorBoton] = useState(colores.slice(0,4))
    const [mensaje, setMensaje] = useState('')
    const [contador, setContador] = useState(0)

    useEffect(() => {
        setMensaje(`Intentos: ${contador}`);
        if (contador >= 50) {
            setMensaje('Perdiste, superaste los 50 intentos');
        } else {
            const maxRepetidos = Math.max(
                ...Object.values(
                    colorBoton.reduce((acc, color) => {
                        acc[color] = (acc[color] || 0) + 1;
                        return acc;
                    }, {})
                )
            );
            if (maxRepetidos >= 3) {
                setMensaje(`Ganaste en ${contador} intentos!`);
            }
        }
    }, [contador, colorBoton])

    console.log(contador)
    const manejaClickBoton = () =>{
        const nuevosColores = colorBoton.map( () => {
            const indiceAleatorio = Math.floor (Math.random() *colores.length);
            return colores[indiceAleatorio];
        });
        setColorBoton(nuevosColores)
        //setMensaje('intento')
        setContador(contador + 1)
    }

    return(
        <>
        <div>
            <h1>Juego de colores</h1>
            <p>Presione cualquier boton para cambiar los colores. Si dos o más coinciden, ganas.</p>
            <div>
                {colorBoton.map((c, i) => (
                    <button
                        key={i}                        
                        onClick={manejaClickBoton}
                        style={{ backgroundColor: c }}
                    >
                        Botón {i + 1}
                    </button>
                ))}
            </div>
            <h2>{mensaje}</h2>
        </div>
        </>
    )
}

export default Ejercicio01