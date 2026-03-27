import { useCrudUsuarios } from "../../../hooks/useCrudUsuarios"
import ComponenteCarga from "../../common/ComponenteCarga";
import ErrorServer from "../../common/ErrorServer";
import AddUsuarioModal from "./AddUsuarioModal";
import TablaUsuarios from "./TablaUsuarios";
import { useEffect, useState } from "react";

export default function CrudUsuarios() {
    const {usuarios, error, loading, getUsuarios , addUsuario , deleteUsuario} = useCrudUsuarios();
    const [seed, setSeed] = useState(1);
    const [isVisible,setIsVisible] = useState(false)

    const resetComponente = () => {
        setSeed(Math.random());
    }

    useEffect(() => {
        getUsuarios();
    }, [getUsuarios,seed]);
    
    //console.log(usuarios)

    if (loading) return <ComponenteCarga/>;
    if (error) return <ErrorServer onRetry={resetComponente}/>;
    
    return (
        <div className="p-16 bg-white rounded-lg shadow-md font-poppins text-base h-auto mt-32 md:mt-0"> 
            <TablaUsuarios data={usuarios} setIsVisible={setIsVisible} deleteUsuario={deleteUsuario}/>
            <AddUsuarioModal isVisible={isVisible} onClose={() => setIsVisible(false)} onAdd={addUsuario}/>
        </div>
    );
}
