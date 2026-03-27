import { InputText } from "primereact/inputtext";
import { InputTextarea } from "primereact/inputtextarea";
import { FileUpload } from "primereact/fileupload";
import { Chips } from "primereact/chips";
import { MarcasType } from "../../../types";
import DoubleButton from "../../common/DoubleButton";

interface FormMarcasProps {
  form: MarcasType;
  onFormChange: (name: string, value: any) => void;
  onSubmit: () => void;
  onFileUpload: (event: any) => void;
  submitLabel: string;
  onCancel?: () => void;
  fileRef?: any;
  showCancelButton ?: boolean;
}

export default function FormMarcas({
  form,
  onFormChange,                                                                                                     
  onSubmit,
  onFileUpload,
  submitLabel,
  fileRef,
  showCancelButton = false,
  onCancel
}: FormMarcasProps) {

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    onFormChange(name, value);
  };

  return (
    <div className="flex flex-col space-y-5 text-base font-poppins">
      <div className="space-y-2">
        <label className="block font-semibold">Nombre de la marca</label>
        <InputText
          placeholder="XTOOLS"
          name="name"
          value={form.name}
          onChange={handleChange}
          className="w-full p-4 border h-[3.2em]"
        />
      </div>
      
      <div className="space-y-2">
        <label className="block font-semibold">Descripción</label>
        <InputTextarea
          placeholder="Marca oficial de PACIFIC"
          name="description"
          value={form.description}
          onChange={handleChange}
          className="w-full border p-3"
        />
      </div>

      <div className="space-y-2">
        <label className="block font-semibold">Categorias</label>
        <div className="card p-fluid w-full">
          <Chips
            value={form.categorias}
            onChange={(e) => onFormChange('categorias', e.value)}
            className="w-full min-h-16"
            separator=","
            placeholder="Soldador inversor, Cortador inversor, Disco de corte"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="block font-semibold">Categorias de consumibles</label>
        <div className="card p-fluid w-full">
          <Chips
            value={form.categorias_consumibles}
            onChange={(e) => onFormChange('categorias_consumibles', e.value)}
            className="w-full min-h-16"
            separator=","
            placeholder="Oxicorte, Relativos, Tipo Bernard"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="block font-semibold">Imagen</label>
        <FileUpload
          ref={fileRef}
          accept="image/*"
          maxFileSize={5000000}
          customUpload
          auto
          uploadHandler={onFileUpload}
          chooseLabel="Seleccionar imagen"
          
        />
      </div>

      <DoubleButton
        labelSubmit={submitLabel}
        onSubmit={onSubmit}
        showCancelButton={showCancelButton}
        onCancel={onCancel}
      />

    </div>
  );
}