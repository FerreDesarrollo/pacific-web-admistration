import { Dialog } from "primereact/dialog";
import { ConsumiblesType } from "../../../types";
import FormConsumibles from "./FormConsumibles";
import { Dispatch, SetStateAction } from "react";

interface ModalConsumiblesProps {
  isVisible: boolean;
  data: ConsumiblesType;
  onHide: () => void;
  setIsLoading: (value: SetStateAction<boolean>) => void,
  setForm : Dispatch<React.SetStateAction<ConsumiblesType>>
  items : ConsumiblesType[]
  setItems : Dispatch<SetStateAction<ConsumiblesType[]>>
}
export default function ModalConsumibles({isVisible,data,onHide,setIsLoading,setForm,items,setItems}:ModalConsumiblesProps) {

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };
    
    const handleDropdownChange = (name: keyof ConsumiblesType, value: string) => {
        setForm(prev => ({ ...prev, [name]: value }));
        
    };

  return (
    <Dialog
      visible={isVisible}
      onHide={onHide}
      header={"Editar consumible"}
      modal
      className="w-[90%] md:w-[50%]">
      
      <div className="flex flex-col gap-4 text-xl font-poppins">
        <FormConsumibles 
          form={data} 
          setIsLoading={setIsLoading}
          handleChange={handleChange}
          handleDropdownChange={handleDropdownChange}
          action={2}
          onHide={onHide}
          items={items}
          setItems={setItems}
          showCancelButton={true}
          />
      </div>

    </Dialog>
  )
}
