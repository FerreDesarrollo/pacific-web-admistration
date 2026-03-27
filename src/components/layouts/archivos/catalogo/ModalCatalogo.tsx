import {Dispatch, SetStateAction, useRef, useState } from 'react';
import { errorAlert, successAlert } from '../../../../utils/utils';
import { Dialog } from "primereact/dialog";
import FormCatalogo from './FormCatalogo';
import { ArchivosType } from '../../../../types';
import { addCatalogos, updateCatalogo } from '../../../../api/catalogo';

interface ModalCatalogoProps {
  isVisible: boolean; 
  onHide: () => void;
  selectedItem?: ArchivosType;
  updateTableData: (newItem: ArchivosType, isEditing: boolean) => void;
  setIsLoadingModal: Dispatch<SetStateAction<boolean>>
}

export default function ModalCatalogo({isVisible, onHide, selectedItem, updateTableData , setIsLoadingModal}:ModalCatalogoProps) {
  const [file, setFile] = useState<File>({name:'',size:0,type:'',lastModified:0} as File);
  const [portada, setPortada] = useState<File>({name:'',size:0,type:'',lastModified:0} as File);
  const [edicion,setEdicion] = useState('')
  const fileRef = useRef(null);


  const resetData = () => {
    setFile({name:'',size:0,type:'',lastModified:0} as File);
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
    const data = {
      catalogo: file,
      portada : portada,
      edicion : edicion
    }
    try {
      let response;
      setIsLoadingModal(true)
      if(selectedItem) {
        response = await updateCatalogo(selectedItem.id, data);
      } else {
        response = await addCatalogos(data);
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
      header={selectedItem ? "Editar catalogo" : "Añadir catalogo"}
      modal
      draggable={false}
      className="w-[90%] md:w-[50%]">
      
      <div className='p-6 text-base text-black/80'>
        <FormCatalogo 
            uploadFile={uploadFile} 
            fileRef={fileRef} 
            handleFileUpload={handleFileUpload} 
            handlePortadaUpload={handdlePortadaUpload}
            isEditing={!!selectedItem}
            edicion={edicion}
            setEdicion={setEdicion}
            onCancel={handleHide}
        />
      </div>
    </Dialog>
  )
}
