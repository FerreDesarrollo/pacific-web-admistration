import { useState } from "react";
import { CentrosServicioType } from "../../../types";
import { addCentrosServicios } from "../../../api/centrosServicios";
import { errorAlert, successAlert } from "../../../utils/utils";
import FormCentrosServicios from "./FormCentrosServicios";
import ModalLoading from "../../common/ModalLoading";
import DoubleButton from "../../common/DoubleButton";

export default function AddCentrosServicios() {
  const [form, setForm] = useState<CentrosServicioType>({
    nombre: "",
    telefono: "",
    liga_mapa: "",
    direccion: "",
    estado: { name: "", code: "" },
    pais: { name: "", code: "" }
  });
  const [loading, setLoading] = useState(false);

  const resetData = () => {
    setForm({
      nombre: "",
      telefono: "",
      liga_mapa: "",
      direccion: "",
      estado: { name: "", code: "" },
      pais: { name: "", code: "" },
    });
  };

  const sendData = async () => {
    if (!form.nombre || !form.telefono || !form.liga_mapa || !form.direccion || !form.estado || !form.pais) {
      errorAlert("Todos los campos son obligatorios. Por favor, complete todos los campos.");
      return;
    }
    
    try {
      setLoading(true);
      const response = await addCentrosServicios(form);
      if (response.error === false) {
        successAlert("Distribuidor guardado correctamente!");
        resetData();
      } else {
        errorAlert("Ocurrió un error, intente nuevamente!");
      }
    } catch (error) {
      console.error("Error interno: ", error);
      errorAlert("Error interno: " + error);
    }finally{
      setLoading(false);
    }
  };

  return (
    <section className="p-6 bg-white rounded-lg shadow-md font-poppins text-base h-auto mt-32 md:mt-0">
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-12">Agregar un nuevo centro de servicio</h1>
        <FormCentrosServicios form={form} setForm={setForm} />
        <DoubleButton
          labelSubmit="Guardar"
          onSubmit={sendData}
          showCancelButton={false}
        />
      </div>
      <ModalLoading isLoading={loading} />
    </section>
  );
}