import {Dispatch, SetStateAction, useEffect, useState } from 'react';
import { errorAlert, successAlert } from '../../../../utils/utils';
import { Dialog } from "primereact/dialog";
import { ArchivosType } from '../../../../types';
import FormTutoriales from './FormTutoriales';
import { addTutoriales, updateTutorial } from '../../../../api/tutoriales';

interface ModalTutorialesProps {
  isVisible: boolean; 
  onHide: () => void;
  selectedItem?: ArchivosType;
  updateTableData: (newItem: ArchivosType, isEditing: boolean) => void;
  setIsLoadingModal: Dispatch<SetStateAction<boolean>>
}

export default function ModalTutoriales({isVisible, onHide, selectedItem, updateTableData , setIsLoadingModal}:ModalTutorialesProps) {
  const [url,setUrl] = useState('')
  const [codigoProducto,setCodigoProducto] = useState('')

  const resetData = () => {
    setUrl('')
    setCodigoProducto('')
  }
  
  useEffect(() => {
    if(selectedItem) {
      // @ts-ignore
      setCodigoProducto(selectedItem.codigo_producto);
      setUrl(selectedItem.url_archivo)
    }
  }, [selectedItem]);  


  const uploadFile = async () => {
    const data = {
      url_archivo: url,
      codigo_producto : codigoProducto
    }
    try {
      let response;
      setIsLoadingModal(true)
      if(selectedItem) {
        response = await updateTutorial(selectedItem.id, data);
      } else {
        response = await addTutoriales(data);
      }

      if(response.error){
        errorAlert('Error al procesar el archivo')
      }else{
        successAlert(response.body.message)
        updateTableData(response.body.data, !!selectedItem)
        resetData()
        onHide()
      }
    } catch (error) {
      // @ts-expect-error
      errorAlert('Error interno: ' + error.response.data.body)
    }finally{
        setIsLoadingModal(false)
    }
  }
  const handleHide = () => {
    resetData()
    onHide()
  }

  return (
    <Dialog
      draggable={false}
      visible={isVisible}
      onHide={handleHide}
      header={selectedItem ? "Editar video tutorial" : "Añadir video tutorial"}
      modal
      className="w-[90%] md:w-[50%]">
      
      <div className='text-base text-black/80 p-6'>
        <FormTutoriales
            uploadDatos={uploadFile} 
            isEditing={!!selectedItem}
            setUrl={setUrl}
            url={url}
            setCodigoProducto={setCodigoProducto}
            codigoProducto={codigoProducto}
            onCancel={handleHide}
        />
      </div>
    </Dialog>
  )
}
