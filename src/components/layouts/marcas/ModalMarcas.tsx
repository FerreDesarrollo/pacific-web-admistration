import { useState, useEffect, Dispatch, SetStateAction, useRef } from "react";
import { Dialog } from "primereact/dialog";
import { MarcasType } from "../../../types";
import { addMarcas, updateMarcas } from "../../../api/marcas";
import { updateImage, uploadImage } from "../../../api/imagesPublicaciones";
import FormMarcas from "./FormMarcas";
import { errorAlert, successAlert } from "../../../utils/utils";

interface ModalMarcasType {
  isVisible: boolean;
  data?: MarcasType | null;
  onHide: () => void;
  option: string;
  load: Dispatch<SetStateAction<boolean>>;
  setData: Dispatch<SetStateAction<MarcasType[]>>;
  items: MarcasType[];
}

export default function ModalMarcas({
  isVisible,
  data,
  onHide,
  option,
  load,
  setData,
  items
}: ModalMarcasType) {
  const [form, setForm] = useState<MarcasType>({} as MarcasType);
  const [file, setFile] = useState<File | null>(null);
  const fileRef = useRef(null);

  useEffect(() => {
    if (data) {
      setForm({ 
        ...data,
        // @ts-ignore: Object is possibly 'null'.
        categorias: data.categorias && data.categorias.split(";"), 
        // @ts-ignore: Object is possibly 'null'.
        categorias_consumibles: data.categorias_consumibles && data.categorias_consumibles.split(";")
      });
    } else {
      resetData();
    }
  }, [data]);

  const handleFormChange = (name: string, value: any) => {
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const resetData = () => {
    setForm({
      name: "",
      image: "",
      description: "",
      categorias: [],
      categorias_consumibles: []
    });
  };

  const handleFileUpload = (event: any) => {
    setFile(event.files[0]);
  };

  const saveData = async () => {
    if (!form.name || !form.description || (!form.image && !file)) {
      errorAlert("Todos los campos son obligatorios. Por favor, complete todos los campos.");
      return;
    }

    try {
      load(true);
      let imageUrl = form.image;

      if (file) {
        const responseImage = option === "add" ? 
          await uploadImage(file, {}, 'images/marcas') : 
          await updateImage(form.image, file, {}, 'images/marcas');

        if (!responseImage.error) {
          imageUrl = responseImage.body.imageUrl;
        } else {
          errorAlert("Error al subir la imagen, intente nuevamente!");
          return;
        }
      }

      const formWithImage = { ...form, image: imageUrl };
      const response = option === "add" ? 
        await addMarcas(formWithImage) : 
        await updateMarcas(formWithImage);

      if (response.error === false) {
        successAlert(response.body.message);
        if (option === "add") {
          setData([...items, response.body.data]);
          resetData();
        } else {
          setData(items.map(item => item.id === response.body.data.id ? response.body.data : item));
        }
        setFile(null);
        onHide();
      } else {
        errorAlert("Ocurrió un error, intente nuevamente!");
      }
    } catch (error) {
      errorAlert("Error interno: " + error);
    } finally {
      load(false);
    }
  };

  return (
    <Dialog
      visible={isVisible}
      onHide={onHide}
      header={option !== "add" ? "Editar Marca" : "Agregar Marca"}
      modal
      className="w-[90%] md:w-[50%] z-auto"
    >
      <FormMarcas
        form={form}
        onFormChange={handleFormChange}
        onSubmit={saveData}
        onFileUpload={handleFileUpload}
        submitLabel="Guardar"
        onCancel={onHide}
        fileRef={fileRef}
        showCancelButton={true}
      />
    </Dialog>
  );
}