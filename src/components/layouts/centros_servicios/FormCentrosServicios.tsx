import { useEffect, useState } from "react";
import { InputText } from "primereact/inputtext";
import { InputTextarea } from "primereact/inputtextarea";
import { CentrosServicioType } from "../../../types";
import { InputMask, InputMaskChangeEvent } from "primereact/inputmask";
import { AutoComplete, AutoCompleteChangeEvent, AutoCompleteCompleteEvent } from "primereact/autocomplete";
import { CountryService, PaisType } from "../../../services/paises";
import { EstadoService, EstadoType } from "../../../services/estados";

interface FormCentrosServiciosProps {
  form: CentrosServicioType;
  setForm: (form: CentrosServicioType) => void;
}

export default function FormCentrosServicios({ form, setForm }: FormCentrosServiciosProps) {
  const [paises, setPaises] = useState<PaisType[]>([] as PaisType[]);
  const [estados, setEstados] = useState<EstadoType[]>([] as EstadoType[]);
  const [filteredCountries, setFilteredCountries] = useState<PaisType[]>([]);
  const [filteredEstados, setFilteredEstados] = useState<EstadoType[]>([]);

  useEffect(() => {
    CountryService.getCountries().then((data) => setPaises(data));
    EstadoService.getStates().then((data) => setEstados(data));
  }, []);

  type HandleChangeEvent = React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | InputMaskChangeEvent;
  
  const handleChange = (e: HandleChangeEvent) => {
    const { name, value } = e.target as HTMLInputElement | HTMLTextAreaElement;
    setForm({ ...form, [name]: value });
  };

  const search = (event: AutoCompleteCompleteEvent) => {
    setTimeout(() => {
      let _filteredCountries = !event.query.trim().length
        ? [...paises]
        : paises.filter((country) => country.name.toLowerCase().startsWith(event.query.toLowerCase()));
      setFilteredCountries(_filteredCountries);
    }, 100);
  };

  const searchEstados = (event: AutoCompleteCompleteEvent) => {
    setTimeout(() => {
      let _filteredEstados = !event.query.trim().length
        ? [...estados]
        : estados.filter((estado) => estado.name.toLowerCase().startsWith(event.query.toLowerCase()));
      setFilteredEstados(_filteredEstados);
    }, 100);
  };

  const itemTemplate = (item: any) => {
    return (
      <div className="flex align-items-center">
        <img
          alt={item.name}
          src="https://primefaces.org/cdn/primereact/images/flag/flag_placeholder.png"
          className={`flag flag-${item.code.toLowerCase()} mr-2`}
          style={{ width: '28px' }}
        />
        <div>{item.name}</div>
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-5 text-base">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block font-semibold mb-3 ">Nombre del centro de servicio</label>
          <InputText
            name="nombre"
            value={form.nombre}
            onChange={handleChange}
            className="w-full border h-[3.2em] p-3"
            placeholder="Ingrese el nombre del centro de servicio"
          />
        </div>
        <div>
          <label className="block font-semibold mb-3">Teléfono</label>
          <InputMask
            name="telefono"
            mask="(999) 999-9999"
            placeholder="(999) 999-9999"
            value={form.telefono}
            className="border h-[3.2em] w-full p-3"
            onChange={handleChange}
          />
        </div>
      </div>

      <div>
        <label className="block font-semibold mb-3">Liga de Mapa</label>
        <InputText
          name="liga_mapa"
          value={form.liga_mapa}
          onChange={handleChange}
          className="w-full border h-[3.2em] p-3"
          placeholder="Ingrese la liga del mapa"
        />
      </div>

      <div>
        <label className="block font-semibold mb-3">Dirección</label>
        <InputTextarea
          name="direccion"
          value={form.direccion}
          onChange={handleChange}
          className="w-full border p-3"
          rows={3}
          placeholder="Ingrese la dirección"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block font-semibold mb-3">País</label>
          <AutoComplete
            field="name"
            placeholder="Ingrese el país"
            value={form.pais}
            suggestions={filteredCountries}
            completeMethod={search}
            onChange={(e: AutoCompleteChangeEvent) => setForm({ ...form, pais: e.value })}
            itemTemplate={itemTemplate}
            className="w-full h-[3.2em]"
          />
        </div>
        <div>
          <label className="block font-semibold mb-3">Estado</label>
          <AutoComplete
            field="name"
            placeholder="Ingrese el estado"
            value={form.estado}
            suggestions={filteredEstados}
            completeMethod={searchEstados}
            onChange={(e) => setForm({ ...form, estado: e.value })}
            className="w-full h-[3.2em]"
          />
        </div>
      </div>
    </div>
  );
}
