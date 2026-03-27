import { useState } from "react"
import { ConsumiblesType } from "../../../types"
import DialogConsumibles from "./DialogConsumibles"
import { API_BASE } from "../../../utils/utils"

interface ConsumiblesComponentProps {
    data : ConsumiblesType[]
}
export default function ConsumiblesComponent({data}:ConsumiblesComponentProps) {
    const [isVisible,setIsVisible] = useState(false)
    const [itemSelected,setItemSelected] = useState<ConsumiblesType>({} as ConsumiblesType)

    const handdlesClickItem = (item : ConsumiblesType) => {
        setItemSelected(item)
        setIsVisible(true)
    }
  return (
    <div className="mt-16 pt-16 mb-16">
        <h1 className="text-4xl font-bold">Consumibles</h1>
        {data.length > 0 
        ? <div className="grid grid-cols-2 md:grid-cols-5 gap-10 rounded-md">
            {data.map((item) => (
                <div className="mt-10 flex justify-center items-center 
                    flex-col p-2 shadow-md shadow-neutral-200  border-orange-200 hover:border hover:text-orange-600 rounded-lg cursor-pointer 
                    transition-all duration-300 ease-in-out"
                    onClick={() => handdlesClickItem(item)}>
                    <img alt={item.nombre} src={`${API_BASE}${item.imagen}`} className="w-[70%]"/>
                    <h1 className="text-xl mt-5 mb-5">{item.nombre} - {item.modelo}</h1>
                </div>
            ))}
        </div> 
        
        : <div className="mt-5">Sin consumibles disponibles</div>}
        <DialogConsumibles isVisibleModal={isVisible} setIsVisibleModal={setIsVisible} item={itemSelected}/>
    </div>
  )
}
