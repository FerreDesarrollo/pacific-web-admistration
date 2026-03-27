import { Dialog } from "primereact/dialog";
import { Dispatch, SetStateAction } from "react";
import { ConsumiblesType } from "../../../types";
import { API_BASE } from "../../../utils/utils";

interface DialogConsumiblesProps{
    isVisibleModal : boolean
    setIsVisibleModal : Dispatch<SetStateAction<boolean>> 
    item : ConsumiblesType
}
export default function DialogConsumibles({isVisibleModal,setIsVisibleModal,item}:DialogConsumiblesProps) {
  return (
    <Dialog modal draggable={false} visible={isVisibleModal} onHide={() => setIsVisibleModal(false)}>
            <img alt={item.nombre} src={`${API_BASE}${item.imagen}`} className="rounded-lg w-[175px] shadow-md shadow-neutral-100 mx-auto"/>
            <h1 className="text-2xl font-poppins text-black mb-3">{item.nombre}</h1>
            <p className="text-xl font-poppins">{item.modelo}</p> 
      </Dialog>
  )
}
