import { Dispatch, SetStateAction, useEffect, useState } from "react"
import { tecnologiasPacific, tecnologiasXtools, tecnologiasXtoolsPro } from "../../data/tecnologias"
import { TecnologiasType } from "../../types"
import { Dialog } from 'primereact/dialog';

interface modalInfoProps {
    isVisibleModal : boolean
    setIsVisibleModal : Dispatch<SetStateAction<boolean>>
    item : TecnologiasType
}
const ModalInfo = ({isVisibleModal,setIsVisibleModal,item} : modalInfoProps) => {
    return(
        <Dialog draggable={false} visible={isVisibleModal} style={{ width: '415px' }} onHide={() => {if (!isVisibleModal) return; setIsVisibleModal(false); }} className="text-pretty">
            <h1 className="text-2xl font-poppins text-black mb-3">{item.nombre}</h1>
            <p className="text-xl font-poppins">{item.descripcion}</p>
        </Dialog>    
    )
}

interface GlosarioXtoolsProps {
    dataName : any
    marca : string
}
export const GlosarioXtoolsPro = ({dataName,marca}:GlosarioXtoolsProps) => {
    const [data,setData] = useState<TecnologiasType>()
    const [isVisibleModal,setIsVisibleModal] = useState(false)
    const [selectedItem,setSelectedItem] = useState<TecnologiasType>({} as TecnologiasType)

    const handdleOnClick  = (item : TecnologiasType) => {
        setSelectedItem(item)
        setIsVisibleModal(!isVisibleModal)
    }

    useEffect( () => {
        switch (marca){
            case 'XTOOLS PRO':
                setData(tecnologiasXtoolsPro.find((i) => i.nombre === dataName))
                break
            case 'XTOOLS': 
                setData(tecnologiasXtools.find((i) => i.nombre === dataName))
        }
    },[])
    return(
        <div className="font-poppins">
            {data && (
            <div className="flex items-center space-x-5 w-full p-4
                bg-opacity-65 border border-orange-400 transition-all duration-300 ease-in-out 
                hover:bg-orange-50 rounded-md select-none cursor-pointer hover:text-orange-500"
                onClick={()=>{handdleOnClick(data)}}>
                <h1 className="font-bold   bg-neutral-50 shadow-sm shadow-neutral-300 p-2 text-3xl text-orange-500">{data.simbologia}</h1>
                <h2 className="text-xl">{data.nombre}</h2>
            </div>
            )}
            <ModalInfo isVisibleModal={isVisibleModal} setIsVisibleModal={setIsVisibleModal} item={selectedItem}/>
        </div>
    )
}

interface GlosarioPacificProps {
    dataName : any
}

export const GlosarioPacific = ({dataName}:GlosarioPacificProps) => {
    const [data,setData] = useState<TecnologiasType>()
    const [isVisibleModal,setIsVisibleModal] = useState(false)
    const [selectedItem,setSelectedItem] = useState<TecnologiasType>({} as TecnologiasType)

    const handdleOnClick  = (item : TecnologiasType) => {
        setSelectedItem(item)
        setIsVisibleModal(!isVisibleModal)
    }
    useEffect (() => {
        setData(tecnologiasPacific.find(i => i.nombre === dataName))
    })
    return(
        <div className="font-poppins">
            {data && (
            <div className="w-full border border-appBase-dark cursor-pointer transition-all duration-300 ease-in hover:border-appBase-600 hover:bg-appBase-100"
                onClick={()=>{handdleOnClick(data)}}>
                <h2 className="text-xl text-appBase-900 font-bold p-4 text-center">+ {data.nombre}</h2>
            </div>
            )}
            <ModalInfo isVisibleModal={isVisibleModal} setIsVisibleModal={setIsVisibleModal} item={selectedItem}/>
        </div>
    )
}
