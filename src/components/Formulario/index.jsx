import { use, useEffect, useState } from "react";

const Forulario = () => {
    const [materiaA, setMateriaA] = useState(0);
    const [materiaB, setMateriaB] = useState(0);
    const [materiaC, setMateriaC] = useState(0);
    const [nome, setNome] = useState("");

    useEffect(() => {
        console.log("O componente foi montado");

        return () => {
            console.log("O componente foi desmontado");
        }
    }, []);

    useEffect(() => {
        console.log("O nome foi atualizado");
    }, [nome]);
    
    useEffect(() => {
        console.log("As notas foram atualizadas");
    }, [materiaA, materiaB, materiaC]);


    const alteraNome = (evento) => {
        // setNome(evento.target.value);
        setNome(estadoAnterior => {
            
            return evento.target.value;
        })

    }

    const renderizaResultado = () => {
        let soma = materiaA + materiaB + materiaC;
        let media = soma / 3;
        
        if(media >= 7){
            return <p>Ola {nome}, voce foi aprovado com média {media.toFixed(1)}</p>
        }else{
            return <p>Olá {nome}, voce foi reprovado com média {media.toFixed(1)}</p>
        }
    }
    return(
        <form>
            <ul>
                {[1,2,3,4,5].map(item => (
                    <li key={item}>Item {item}</li>
                ))}
            </ul>
            <input type="text" placeholder="Digite o nome" onChange={alteraNome}/>
            <input type="number" placeholder="Nota matéria A" onChange={evento => setMateriaA(parseInt(evento.target.value))}/>
            <input type="number" placeholder="Nota matéria B" onChange={evento => setMateriaB(parseInt(evento.target.value))}/>
            <input type="number" placeholder="Nota matéria C" onChange={evento => setMateriaC(parseInt(evento.target.value))}/>
            {renderizaResultado()}
        </form>
    )
}

export default Forulario;