import { FileUpload } from "primereact/fileupload";
import { InputText } from "primereact/inputtext";
import { Dispatch, SetStateAction } from "react";
import DoubleButton from "../../../common/DoubleButton";

interface FormCatalogoProps {
    fileRef: any;
    handleFileUpload: (event: any) => void;
    handlePortadaUpload: (event: any) => void;
    uploadFile: () => void;
    isEditing: boolean;
    setEdicion: Dispatch<SetStateAction<string>>;
    edicion : string;
    onCancel: () => void;
}

export default function FormCatalogo(
    {
        fileRef,
        handleFileUpload,
        handlePortadaUpload,
        uploadFile,
        isEditing,
        setEdicion,
        edicion,
        onCancel
    }:FormCatalogoProps) {
  return (
        <div className="w-full">
            <div className="flex flex-col mb-12">
                <label htmlFor="edicion" className="font-bold">Edición</label>
                <InputText
                    placeholder="2024"
                    id="edicion"
                    className="p-2 border h-12"
                    onChange={(e) => {
                        setEdicion(e.currentTarget.value);
                    }}
                    value={edicion}
                />                
            </div>
            <div>
                <label htmlFor="file" className="font-bold">
                    Catalogo
                </label>
                <FileUpload
                    ref={fileRef}
                    accept=".pdf"
                    chooseLabel="Seleccionar"
                    maxFileSize={12000000} //12mb max value
                    customUpload
                    auto
                    uploadHandler={handleFileUpload}
                />
            </div>

            <div>
                <label htmlFor="file" className="font-bold">
                    Imagen de portada
                </label>
                <FileUpload
                    ref={fileRef}
                    accept="image/*"
                    chooseLabel="Seleccionar"
                    maxFileSize={3000000}
                    customUpload
                    auto
                    uploadHandler={handlePortadaUpload}
                />
            </div>
            
            <DoubleButton
                labelSubmit={isEditing ? 'Actualizar' : 'Subir catalogo'}
                onSubmit={uploadFile}
                onCancel={onCancel}
            />
        </div>
  );
}
