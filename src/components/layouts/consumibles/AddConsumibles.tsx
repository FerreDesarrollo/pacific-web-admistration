import React, { useRef, useState } from 'react'
import { ConsumiblesType } from '../../../types'
import FormConsumibles from './FormConsumibles';
import ModalLoading from '../../common/ModalLoading';

export default function AddConsumibles() {
    const [form,setForm] = useState<ConsumiblesType>({} as ConsumiblesType)
    const [isLoading,setIsLoading] = useState(false)
    const fileRef = useRef(null);


    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };
    
    const handleDropdownChange = (name: keyof ConsumiblesType, value: string) => {
        setForm(prev => ({ ...prev, [name]: value }));
        
    };

  const resetData = () => {
    setForm(
      {
        codigo_interno : "",
        codigo_producto : "",
        nombre : "",
        linea : "",
        modelo : "",
        imagen : ""
      }
    )
    
    if (fileRef && fileRef.current) {
      // @ts-ignore: Object is possibly 'null'. //este comentario sirve para ignorar el problema de is posible null
      fileRef.current.clear(); 
    }

  }

  return (
    <section className='p-6 bg-white rounded-lg shadow-md font-poppins text-slate-900 h-auto mt-32 md:mt-0'>
        <div className='p-6'>
            <h1 className="text-3xl font-bold mb-16 text-center md:text-start">Agregar un nuevo consumible</h1>
            {/*   COMPONENTE PARA EL FORMULARIO  */}
            <FormConsumibles 
                form={form} 
                handleChange={handleChange} 
                handleDropdownChange={handleDropdownChange} 
                setIsLoading={setIsLoading} 
                action={1}
                resetData={resetData}
                fileRef={fileRef}
                />
  
        </div>

        <ModalLoading isLoading={isLoading}/>
    </section>
  )
}
