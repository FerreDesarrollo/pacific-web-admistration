import React, { useState } from "react";
import { Dialog } from "primereact/dialog";
import "primereact/resources/primereact.min.css";
import "primereact/resources/themes/lara-light-blue/theme.css";
import { PublicacionType } from "../../../types";
import { updatePublicacion } from "../../../api/publicaciones";
import ModalLoading from "../../common/ModalLoading";
import { updateImage } from "../../../api/imagesPublicaciones";
import { errorAlert, successAlert } from "../../../utils/utils";
import PublicacionForm from "./PublicacionForm";

interface ModalEditProps {
  publicacion: PublicacionType;
  onClose: () => void;
  onUpdate: (updatedPublicacion: PublicacionType) => void;
  isVisible : boolean
}

export default function ModalEdit({ publicacion, onClose, onUpdate , isVisible }: ModalEditProps) {
  const [formData, setFormData] = useState<PublicacionType>({
    ...publicacion,
    date: publicacion.date ? new Date(publicacion.date) : new Date(),
    description: publicacion.description || "", 
    image: publicacion.image || null
  });
  const [file, setFile] = useState<File | null>(null);
  const [isLoadingModal, setIsLoadingModal] = useState(false);

  // Manejar cambios en los inputs
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Manejar cambios en la fecha
  const handleDateChange = (e: any) => {
    setFormData({ ...formData, date: e.value });
  };

  // Manejar cambios en la descripción
  const handleDescriptionChange = (e: string) => {
    setFormData({ ...formData, description: e });
  };

  // Manejar la subida de archivos
  const handleFileUpload = async (event: any) => {
    setFile(event.files[0])
  };

  // Manejar el envío del formulario
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsLoadingModal(true);
      if(formData.image !== null && file !== null){
        const responseImage = await updateImage(formData.image ,file && file, {}, 'images/publicaciones');
        if(!responseImage.error){
          const dataToSave = { ...formData , image : responseImage.body.imageUrl}
          const response = await updatePublicacion(dataToSave)
          if(response.body){
            successAlert("Publicación e imagen actualizada exitosamente")
            onUpdate({...formData , image : responseImage.body.imageUrl});
            onClose();
          }
        }
      } else {
        const response = await updatePublicacion(formData);
        if (response.body) {
          successAlert("Publicación actulizada exitosamente")
          onUpdate(formData);
          onClose();
        } else {
          throw new Error("La respuesta de la API no tiene la estructura esperada");
        }
      }
    } catch (error) {
      console.error("Error", error as Error);
      errorAlert("Error interno: " + error)
    } finally {
      setIsLoadingModal(false);
    }
  };

  return (
    <Dialog
      visible={isVisible}
      onHide={onClose}
      header={"Editar publicación"}
      modal
      className="w-[90%] md:w-[50%] z-auto"
    >
      <div className="p-4 text-slate-900">
        <PublicacionForm
          formData={formData}
          onInputChange={handleInputChange}
          onDateChange={handleDateChange}
          onDescriptionChange={handleDescriptionChange}
          onFileUpload={handleFileUpload}
          onSubmit={handleSubmit}
          onCancel={onClose}
          submitLabel="Guardar cambios"
          showCancelButton={true}
        />
      </div>
      <ModalLoading isLoading={isLoadingModal} />
    </Dialog>
  );
}