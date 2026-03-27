import { useState, useEffect, Dispatch, SetStateAction } from "react";
import { Dialog } from "primereact/dialog";
import { DistribuidoresType } from "../../../types";
import { addDistribuidores, updateDistibuidores } from "../../../api/distribuidores";
import { CountryService, PaisType } from "../../../services/paises";
import { EstadoService, EstadoType } from "../../../services/estados";
import { errorAlert, successAlert } from "../../../utils/utils";
import FormDistribuidores from "./FormDistribuidores";
import { AutoCompleteCompleteEvent } from "primereact/autocomplete";
import { InputMaskChangeEvent } from "primereact/inputmask";

interface ModalDistribuidoresProps {
  isVisible: boolean;
  distribuidor?: DistribuidoresType | null;
  onHide: () => void;
  option: string;
  items : DistribuidoresType[];
  setItems: Dispatch<SetStateAction<DistribuidoresType[]>>;
  setIsLoading: Dispatch<SetStateAction<boolean>>
}

export default function ModalDistribuidores({
  isVisible,
  distribuidor,
  onHide,
  option,
  items,
  setItems,
  setIsLoading
}: ModalDistribuidoresProps) {
  const [form, setForm] = useState<DistribuidoresType>({
    distribuidor: "",
    telefono: "",
    liga_mapa: "",
    direccion: "",
    estado: { name: "", code: "" },
    pais: { name: "", code: "" },
  });
  const [paises, setPaises] = useState<PaisType[]>([]);
  const [estados, setEstados] = useState<EstadoType[]>([]);
  const [filteredCountries, setFilteredCountries] = useState<PaisType[]>([]);
  const [filteredEstados, setFilteredEstados] = useState<EstadoType[]>([]);

  // Definir un tipo de unión para los eventos
  type HandleChangeEvent = React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | InputMaskChangeEvent;

  const handleChange = (e: HandleChangeEvent) => {
    const { name, value } = e.target as HTMLInputElement | HTMLTextAreaElement;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const resetData = () => {
    setForm({
      distribuidor: "",
      telefono: "",
      liga_mapa: "",
      direccion: "",
      estado: { name: "", code: "" },
      pais: { name: "", code: "" },
    });
  };

  const search = (event: AutoCompleteCompleteEvent) => {
    setTimeout(() => {
      let _filteredCountries;

      if (!event.query.trim().length) {
        _filteredCountries = [...paises];
      } else {
        _filteredCountries = paises.filter((country) => {
          return country.name.toLowerCase().startsWith(event.query.toLowerCase());
        });
      }

      setFilteredCountries(_filteredCountries);
    }, 100);
  };

  const searchEstados = (event: AutoCompleteCompleteEvent) => {
    setTimeout(() => {
      let _filteredEstados;

      if (!event.query.trim().length) {
        _filteredEstados = [...estados];
      } else {
        _filteredEstados = estados.filter((estado) => {
          return estado.name.toLowerCase().startsWith(event.query.toLowerCase());
        });
      }

      setFilteredEstados(_filteredEstados);
    }, 100);
  };

  const sendData = async () => {
    if (!form.distribuidor || !form.telefono || !form.liga_mapa || !form.direccion) {
      errorAlert("Todos los campos son obligatorios. Por favor, complete todos los campos.");
      return;
    }

    try {
      setIsLoading(true)
      const response = await addDistribuidores(form);
      if (response.error === false) {
        successAlert(response.body.message);
        setItems([...items , response.body.data])
        resetData();
        onHide();
      } else {
        errorAlert(response.body.message);
      }
    } catch (error) {
      console.error("Error interno: ", error);
      errorAlert("Error interno: " + error);
    } finally {
      setIsLoading(false)
    }
  };

  const updateData = async () => {
    if (
      distribuidor &&
      distribuidor.distribuidor === form.distribuidor &&
      distribuidor.telefono === form.telefono &&
      distribuidor.liga_mapa === form.liga_mapa &&
      distribuidor.direccion === form.direccion &&
      distribuidor.estado === form.estado &&
      distribuidor.pais === form.pais
    ) {
      errorAlert("No hay datos modificados.");
      return;
    }

    try {
      setIsLoading(true)
      const response = await updateDistibuidores(form);
      if (response.error === false) {
        successAlert(response.body.message);
        setItems(items.map(item => item.id === response.body.data.id ? response.body.data : item))
        onHide();
      } else {
        errorAlert(response.status + ": " + response.body.message);
      }
    } catch (error) {
      console.error("Error interno: ", error);
      errorAlert("Error interno: " + error);
    } finally {
      setIsLoading(false)
    }
  };

  const saveData = () => {
    if (option === "add") {
      sendData();
    } else {
      updateData();
    }
  };

  useEffect(() => {
    if (distribuidor) {
      setForm({ ...distribuidor });
    } else {
      resetData();
    }
  }, [distribuidor]);

  useEffect(() => {
    CountryService.getCountries().then((data) => setPaises(data));
    EstadoService.getStates().then((data) => setEstados(data));
  }, []);

  return (
    <Dialog
      visible={isVisible}
      onHide={onHide}
      header={option !== "add" ? "Editar Distribuidor" : "Agregar Distribuidor"}
      modal
      className="w-[90%] md:w-[50%]"
    >
      <FormDistribuidores
        form={form}
        handleChange={handleChange}
        filteredCountries={filteredCountries}
        filteredEstados={filteredEstados}
        search={search}
        searchEstados={searchEstados}
        setForm={setForm}
        onSubmit={saveData}
        showCancelButton={true}
        onCancel={onHide}
        submitLabel={option === "add" ? "Guardar" : "Actualizar"}
      />
    </Dialog>
  );
}