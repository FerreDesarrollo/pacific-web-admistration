import { useRef, useState } from "react";
import { PublicacionType } from "../../../types";
import { postPublicacion } from "../../../api/publicaciones";
import ModalLoading from "../../common/ModalLoading";
import { errorAlert, successAlert } from "../../../utils/utils";
import { uploadImage } from "../../../api/imagesPublicaciones"; // Añadir esta importación
import PublicacionForm from "./PublicacionForm";

export default function AddPublicaciones() {
  const [formData, setFormData] = useState<PublicacionType>({
    date: new Date(),
    title: "",
    description: "",
    image: null as string | null,
  });
  const [isLoadingModal, setIsLoadingModal] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const fileRef = useRef(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleDateChange = (e: any) => {
    setFormData({ ...formData, date: e.value });
  };

  const handleDescriptionChange = (e: string) => {
    setFormData({ ...formData, description: e });
  };

  const handleFileUpload = (event: any) => {
    setFile(event.files[0]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if(!formData.date || !formData.description || !formData.title || !file){
      errorAlert("Por favor, completa todos los datos incluyendo la imagen.")
      return;
    }

    try {
      setIsLoadingModal(true);
      
      const responseImage = await uploadImage(file, {}, 'images/publicaciones');
      
      if (!responseImage.error) {
        const dataToSave = { ...formData, image: responseImage.body.imageUrl };
        const response = await postPublicacion(dataToSave);

        if (response.body) {
          successAlert("Publicación creada exitosamente");
          setFormData({
            date: new Date(),
            title: "",
            description: "",
            image: null,
          });
          setFile(null);
          if (fileRef.current) {
            // @ts-ignore: Object is possibly 'null'.
            fileRef.current.clear();
          }
        } else {
          throw new Error("La respuesta de la API no tiene la estructura esperada");
        }
      } else {
        errorAlert("Error al subir la imagen, intente nuevamente!");
      }
    } catch (error) {
      console.error("Error", error);
      errorAlert("Error interno: " + error);
    } finally {
      setIsLoadingModal(false);
    }
  };

  return (
    <section className="bg-white rounded-lg shadow-md font-poppins text-base mt-32 md:mt-0 text-slate-900">
      <div className="p-16">
        <h2 className="text-3xl font-bold mb-12">Agregar Publicación</h2>
        <PublicacionForm
          formData={formData}
          onInputChange={handleInputChange}
          onDateChange={handleDateChange}
          onDescriptionChange={handleDescriptionChange}
          onFileUpload={handleFileUpload}
          onSubmit={handleSubmit}
          submitLabel="Guardar"
          fileRef={fileRef}
        />
        <ModalLoading isLoading={isLoadingModal} />
      </div>
    </section>
  );
}