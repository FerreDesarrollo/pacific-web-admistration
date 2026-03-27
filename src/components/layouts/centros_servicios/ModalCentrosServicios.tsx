import { useState, useEffect, Dispatch, SetStateAction } from "react";
import { Dialog } from "primereact/dialog";
import { CentrosServicioType } from "../../../types";
import { addCentrosServicios, updateCentrosServicios } from "../../../api/centrosServicios";
import { errorAlert, successAlert } from "../../../utils/utils";
import FormCentrosServicios from "./FormCentrosServicios";
import DoubleButton from "../../common/DoubleButton";

interface ModalCentrosServiciosProps {
  isVisible: boolean;
  data?: CentrosServicioType | null;
  onHide: () => void;
  option: string;
  setIsLoading: Dispatch<SetStateAction<boolean>>;
  setItems: Dispatch<SetStateAction<CentrosServicioType[]>>
  items : CentrosServicioType[]
}

export default function ModalCentrosServicios({
  isVisible,
  data,
  onHide,
  option,
  setIsLoading,
  setItems,
  items
}: ModalCentrosServiciosProps) {
  const [form, setForm] = useState<CentrosServicioType>({} as CentrosServicioType);

  useEffect(() => {
    if (data) {
      setForm({ ...data });
    } else {
      setForm({} as CentrosServicioType);
    }
  }, [data]);

  const resetData = () => {
    setForm({
      nombre: "",
      telefono: "",
      liga_mapa: "",
      direccion: "",
      estado : {name:"",code:""},
      pais : {name:"",code:""}
    });
  };

  const sendData = async () => {
    if (!form.nombre || !form.telefono || !form.liga_mapa || !form.direccion || !form.estado || !form.pais) {
      errorAlert("Todos los campos son obligatorios. Por favor, complete todos los campos.");
      return;
    }

    try {
      setIsLoading(true);
      const response = await addCentrosServicios(form);
      if (response.error === false) {
        successAlert(response.body.message);
        setItems([...items , response.body.data])
      } else {
        errorAlert(response.status + ": " + response.body.message);
      }
    } catch (error) {
      console.error("Error interno: ", error);
      errorAlert("Error interno: " + error);
    } finally {
      setIsLoading(false);
    }
  };

  const updateData = async () => {
    if (
      data &&
      data.nombre === form.nombre &&
      data.telefono === form.telefono &&
      data.liga_mapa === form.liga_mapa &&
      data.direccion === form.direccion &&
      data.estado === form.estado &&
      data.pais === form.pais
    ) {
      errorAlert("No hay datos modificados.");
      return;
    }

    try {
      setIsLoading(true);
      const response = await updateCentrosServicios(form);
      if (response.error === false) {
        successAlert(response.body.message);
        setItems(items.map(item => item.id === response.body.data.id ? response.body.data : item))
      } else {
        errorAlert(response.body.message);
      }
    } catch (error) {
      console.error("Error interno: ", error);
      errorAlert("Error interno: " + error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveData = () => {
    //console.log("opcion : ", option);
    if (option === "add") {
      sendData();
      resetData();
      onHide();
    } else {
      updateData();
      onHide();
    }
  };

  return (
    <Dialog
      visible={isVisible}
      onHide={onHide}
      header={option !== "add" ? "Editar centro de servicio" : "Agregar centro de servicio"}
      modal
      className="w-[90%] md:w-[50%]"
    >
      <div className="flex flex-col gap-4">
        <FormCentrosServicios form={form} setForm={setForm} />
        <DoubleButton
          onCancel={onHide}
          onSubmit={saveData}
        />
      </div>
    </Dialog>
  );
}