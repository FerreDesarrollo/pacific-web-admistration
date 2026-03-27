import {Dispatch, SetStateAction, useEffect, useRef, useState } from 'react';
import { FichasTecnicasType, FichasTecnicasTypeUpload } from '../../../../types';
import { addFichasTecnicas, updateFichasTecnicas } from '../../../../api/fichasTecnicas';
import { errorAlert, successAlert } from '../../../../utils/utils';
import { Dialog } from "primereact/dialog";
import FormFichasTecnicas from './FormFichasTecnicas';

interface ModalFichasTecnicasProps {
  isVisible: boolean; 
  onHide: () => void;
  selectedItem?: FichasTecnicasType;
  updateTableData: (newItem: FichasTecnicasType, isEditing: boolean) => void;
  setIsLoadingModal: Dispatch<SetStateAction<boolean>>
}

export default function ModalFichasTecnicas({isVisible, onHide, selectedItem, updateTableData,setIsLoadingModal}:ModalFichasTecnicasProps) {
  const [file, setFile] = useState<File>({name:'',size:0,type:'',lastModified:0} as File);
  const [portada, setPortada] = useState<File>({name:'',size:0,type:'',lastModified:0} as File);
  const [codigo_producto,setCodigoProducto] = useState<string>('');
  const fileRef = useRef(null);

  useEffect(() => {
    if(selectedItem) {
      setCodigoProducto(selectedItem.codigo_producto);
    }
  }, [selectedItem]);

  const resetData = () => {
    setFile({name:'',size:0,type:'',lastModified:0} as File);
    setCodigoProducto('');
    if (fileRef && fileRef.current) {
      // @ts-ignore: Object is possibly 'null'.
      fileRef.current.clear(); 
    }
  }
  
  const handleFileUpload = (event: any) => {
    setFile(event.files[0])
  }

  const handdlePortadaUpload = (event : any) => {
    setPortada(event.files[0])
  }

  const uploadFile = async () => {
    const data : FichasTecnicasTypeUpload = {
      ficha_tecnica: file,
      codigo_producto: codigo_producto,
      portada : portada
    }
    try {
      setIsLoadingModal(true)
      let response;
      if(selectedItem) {
        response = await updateFichasTecnicas(selectedItem.id, data);
      } else {
        response = await addFichasTecnicas(data);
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
      visible={isVisible}
      onHide={handleHide}
      header={selectedItem ? "Editar ficha técnica" : "Añadir ficha técnica"}
      modal
      draggable={false}
      className="w-[90%] md:w-[50%]">
      
      <div className='p-6 text-base text-black/80'>
        <FormFichasTecnicas 
          uploadFile={uploadFile} 
          fileRef={fileRef} 
          setCodigoProducto={setCodigoProducto} 
          handleFileUpload={handleFileUpload} 
          handlePortadaUpload={handdlePortadaUpload}
          codigo_producto={codigo_producto}
          isEditing={!!selectedItem}
          onCancel={handleHide}
        />

      </div>
    </Dialog>
  )
}
