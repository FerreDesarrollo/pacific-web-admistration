import { Editor } from "primereact/editor";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { Calendar } from "primereact/calendar";
import { FileUpload } from "primereact/fileupload";
import { PublicacionType } from "../../../types";

interface PublicacionFormProps {
  formData: PublicacionType;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onDateChange: (e: any) => void;
  onDescriptionChange: (value: string) => void;
  onFileUpload: (event: any) => void;
  onSubmit: (e: React.FormEvent) => Promise<void>;
  onCancel?: () => void;
  submitLabel: string;
  fileRef?: React.RefObject<any>;
  showCancelButton?: boolean;
}

export default function PublicacionForm({
  formData,
  onInputChange,
  onDateChange,
  onDescriptionChange,
  onFileUpload,
  onSubmit,
  onCancel,
  submitLabel,
  fileRef,
  showCancelButton = false
}: PublicacionFormProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block font-semibold mb-2">Fecha</label>
          <Calendar
            value={formData.date}
            onChange={onDateChange}
            showIcon
          />
        </div>
        
        <div className="mb-5">
          <label className="block font-semibold mb-2">Título</label>
          <InputText
            placeholder="Titulo de la publicación"
            name="title"
            value={formData.title}
            onChange={onInputChange}
            className="w-full border border-neutral-200 rounded-lg px-3 h-[50px] text-base"
          />
        </div>
      </div>

      <div>
        <label className="block font-semibold">Descripción</label>
        <Editor
          value={formData.description}
          onTextChange={(e) => onDescriptionChange(e.htmlValue || "")}
          className="w-full mt-5 h-[475px] mb-24"
        />
      </div>

      <div>
        <label className="block font-semibold mb-5 mt-5">Imagen de portada</label>
        <div>
          <FileUpload
            ref={fileRef}
            mode="advanced"
            accept="image/*"
            maxFileSize={5000000}
            auto
            customUpload
            uploadHandler={onFileUpload}
            chooseLabel="Seleccionar imagen"
            className="w-full"
          />
        </div>
      </div>

      <div className="flex justify-end gap-4">
        {showCancelButton && onCancel && (
          <Button
            severity="contrast"
            type="button"
            label="Cancelar"
            onClick={onCancel}
            className="bg-gray-500 text-white p-2 rounded-md hover:bg-gray-600 transition-all duration-300 ease-in-out"
          />
        )}
        <Button
            type="submit"
            label={submitLabel}
            className="w-1/5 p-4 bg-appBase-600 text-white hover:bg-appBase-800 transition-all duration-300 ease-in-out"
        />
      </div>
    </form>
  );
}
