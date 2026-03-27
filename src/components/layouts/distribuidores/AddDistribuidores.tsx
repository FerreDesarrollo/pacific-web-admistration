import { useEffect, useState } from "react";
import { addDistribuidores } from "../../../api/distribuidores";
import { DistribuidoresType } from "../../../types";
import { InputMaskChangeEvent } from 'primereact/inputmask';
import { CountryService, PaisType } from "../../../services/paises";
import { AutoCompleteCompleteEvent } from "primereact/autocomplete";
import { EstadoService, EstadoType } from "../../../services/estados";
import { errorAlert, successAlert } from "../../../utils/utils";
import FormDistribuidores from "./FormDistribuidores";
import ModalLoading from "../../common/ModalLoading";

export default function AddDistribuidores() {
  const [form, setForm] = useState<DistribuidoresType>({} as DistribuidoresType);
  const [paises, setPaises] = useState<PaisType[]>([] as PaisType[]);
  const [estados, setEstados] = useState<PaisType[]>([] as PaisType[]);
  const [filteredCountries, setFilteredCountries] = useState<PaisType[]>([]);
  const [filteredEstados, setFilteredEstados] = useState<EstadoType[]>([]);
  const [loading, setLoading] = useState(false);

  // Definir un tipo de unión para los eventos
  type HandleChangeEvent = React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | InputMaskChangeEvent;

  const handleChange = (e: HandleChangeEvent) => {
    const { name, value } = e.target as HTMLInputElement | HTMLTextAreaElement;
    setForm((prev) => ({ ...prev, [name]: value }));
    //console.log(form);
  };

  const resetData = () => {
    setForm({
      distribuidor: '',
      telefono: '',
      liga_mapa: '',
      direccion: '',
      estado: { name: '', code: '' },
      pais: { name: '', code: '' },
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
      setLoading(true);
      const response = await addDistribuidores(form);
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

  useEffect(() => {
    CountryService.getCountries().then((data) => setPaises(data));
    EstadoService.getStates().then((data) => setEstados(data));
  }, []);

  return (
    <section className="p-6 bg-white rounded-lg shadow-md font-poppins text-md h-auto mt-32 md:mt-0 text-slate-900">
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-4">Agregar Distribuidor</h1>
        <FormDistribuidores
          form={form}
          handleChange={handleChange}
          filteredCountries={filteredCountries}
          filteredEstados={filteredEstados}
          search={search}
          searchEstados={searchEstados}
          setForm={setForm}
          onSubmit={sendData}
        />
      </div>
      <ModalLoading isLoading={loading}/>
    </section>
  );
}