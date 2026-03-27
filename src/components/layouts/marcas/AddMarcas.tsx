import { useRef, useState } from "react";
import { MarcasType } from "../../../types";
import { addMarcas } from "../../../api/marcas";
import ModalLoading from "../../common/ModalLoading";
import { uploadImage } from "../../../api/imagesPublicaciones";
import Swal from "sweetalert2";
import FormMarcas from "./FormMarcas";

export default function AddMarcas() {
  const [isLoadingModal, setIsLoadingModal] = useState(false);
  const [file, setFile] = useState<File>({ name: "", size: 0, type: "", lastModified: 0 } as File);
  const fileRef = useRef(null);
  const [form, setForm] = useState<MarcasType>({
    name: "",
    description: "",
    image: "",
    categorias: [],
    categorias_consumibles: []
  });

  const handleFormChange = (name: string, value: any) => {
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleFileUpload = (event: any) => {
    setFile(event.files[0])
  };

  const saveData = async () => {
    if (!form.description || !form.name || file.size <= 0) {
      errorAlert("Todos los campos son obligatorios. Por favor, complete todos los campos.");
      return;
    }
    try {
      setIsLoadingModal(true);
      const responseImage = await uploadImage(file, {}, "images/marcas");
      if (!responseImage.error) {
        setForm(prev => ({ ...prev, image: responseImage.body.imageUrl }));
        //console.log(form);
        //console.log("imagen:", responseImage.body.imageUrl);
        const response = await addMarcas(form,responseImage.body.imageUrl);
        if (response.error === false) {
          successAlert(response.body.message);
          resetForm();
        } else {
          errorAlert("Ocurrió un error, intente nuevamente!");
        }
      }
    } catch (error : any) {
      console.error("Error interno:", error.response.data.body);
      errorAlert("Error interno: " + error);
    } finally {
      setIsLoadingModal(false);
    }
  };

  const resetForm = () => {
    setForm({
      name: "",
      description: "",
      image: "",
      categorias: [],
      categorias_consumibles: []
    });
    if (fileRef.current) {
      (fileRef.current as any).clear();
    }
  };

  const errorAlert = (text: string) => {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: text,
    });
  };

  const successAlert = (text: string) => {
    Swal.fire({
      title: "Éxito!",
      text: text,
      icon: "success",
    });
  };

  return (
    <section className="p-6 bg-white rounded-lg shadow-md font-poppins text-xl h-auto mt-32 md:mt-0">
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-12">Agregar marcas</h1>
        <FormMarcas
          form={form}        
          onFormChange={handleFormChange}
          onSubmit={saveData}
          onFileUpload={handleFileUpload}
          submitLabel="Guardar"
          fileRef={fileRef}
        />
      </div>
      <ModalLoading isLoading={isLoadingModal} />
    </section>
  );
}