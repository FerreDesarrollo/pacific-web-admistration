import { InputText } from "primereact/inputtext";
import { InputTextarea } from "primereact/inputtextarea";
import { InputMask, InputMaskChangeEvent } from 'primereact/inputmask';
import { AutoComplete, AutoCompleteChangeEvent, AutoCompleteCompleteEvent } from "primereact/autocomplete";
import { DistribuidoresType } from "../../../types";
import { PaisType } from "../../../services/paises";
import { EstadoType } from "../../../services/estados";
import DoubleButton from "../../common/DoubleButton";

interface FormDistribuidoresProps {
  form: DistribuidoresType;
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | InputMaskChangeEvent) => void;
  filteredCountries: PaisType[];
  filteredEstados: EstadoType[];
  search: (event: AutoCompleteCompleteEvent) => void;
  searchEstados: (event: AutoCompleteCompleteEvent) => void;
  setForm: React.Dispatch<React.SetStateAction<DistribuidoresType>>;
  onSubmit: () => void;
  submitLabel?: string;
  showCancelButton?: boolean;
  onCancel?: () => void;
}

export default function FormDistribuidores({
  form,
  handleChange,
  filteredCountries,
  filteredEstados,
  search,
  searchEstados,
  setForm,
  onSubmit,
  submitLabel = "Guardar",
  showCancelButton = false,
  onCancel
}: FormDistribuidoresProps) {
  const itemTemplate = (item: any) => {
    return (
      <div className="flex align-items-center">
        <img
          alt={item.name}
          src="https://primefaces.org/cdn/primereact/images/flag/flag_placeholder.png"
          className={`flag flag-${item.code.toLowerCase()} mr-2`}
          style={{ width: '38px' }}
        />
        <div>{item.name}</div>
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 mt-12 md:grid-cols-3">
        <div>
          <label className="block mb-3 font-semibold">Nombre del Distribuidor</label>
          <InputText
            name="distribuidor"
            value={form.distribuidor}
            className="w-full h-[3.2em] p-3 border mb-3"
            onChange={handleChange}
            placeholder="Ingrese el nombre del distribuidor"
          />
        </div>
        <div>
          <label className="block mb-3 font-semibold">Teléfono</label>
          <InputMask
            name="telefono"
            mask="(999) 999-9999"
            placeholder="(999) 999-9999"
            value={form.telefono}
            className="border h-[3.2em] p-3 w-full"
            onChange={handleChange}
          />
        </div>
        <div>
          <label className="block mb-3 font-semibold">Liga de Mapa</label>
          <InputText
            name="liga_mapa"
            value={form.liga_mapa}
            onChange={handleChange}
            className="w-full border h-[3.2em] p-3 mb-3"
            placeholder="Ingrese la liga del mapa"
          />
        </div>
      </div>

      <div>
        <label className="block mt-3 mb-3 font-semibold">Dirección</label>
        <InputTextarea
          name="direccion"
          value={form.direccion}
          onChange={handleChange}
          className="w-full p-3 mt-3 border"
          rows={3}
          placeholder="Ingrese la dirección"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 mt-3 md:grid-cols-2">
        <div className="w-full">
          <label className="block mb-3 font-semibold">País</label>
          <AutoComplete
            field="name"
            placeholder="Ingrese el país del distribuidor"
            value={form.pais}
            suggestions={filteredCountries}
            completeMethod={search}
            onChange={(e: AutoCompleteChangeEvent) => setForm((prev) => ({ ...prev, pais: e.value }))}
            itemTemplate={itemTemplate}
            className="h-[3.2em]"
          />
        </div>
        
        <div>
          <label className="block mb-3 font-semibold">Estado</label>
          <AutoComplete
            field="name"
            placeholder="Ingrese el estado del distribuidor"
            value={form.estado}
            suggestions={filteredEstados}
            completeMethod={searchEstados}
            onChange={(e) => setForm((prev) => ({ ...prev, estado: e.value }))}
            className="h-[3.2em]"
          />
        </div>
      </div>

      <DoubleButton
        labelSubmit={submitLabel}
        onSubmit={onSubmit}
        labelCancel="Cancelar"
        onCancel={onCancel}
        showCancelButton={showCancelButton}
      />
    </div>
  );
}
