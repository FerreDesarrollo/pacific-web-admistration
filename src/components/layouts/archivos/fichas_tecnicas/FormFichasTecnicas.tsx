import { FileUpload } from "primereact/fileupload";
import { InputText } from "primereact/inputtext";
import DoubleButton from "../../../common/DoubleButton";


interface formFichasTecnicasProps {
    setCodigoProducto: (value: string) => void;
    codigo_producto: string;
    fileRef: any;
    handleFileUpload: (event: any) => void;
    handlePortadaUpload: (event: any) => void;
    uploadFile: () => void;
    isEditing: boolean;
    onCancel: () => void;
}

export default function FormFichasTecnicas(
    {
        setCodigoProducto,
        codigo_producto,
        fileRef,
        handleFileUpload,
        handlePortadaUpload,
        uploadFile,
        isEditing,
        onCancel
    }:formFichasTecnicasProps) {
  return (
        <div>    
            <div className="flex flex-col">
                <label htmlFor="codigo_producto" className="font-bold">
                    Código del producto
                </label>
                <InputText
                    placeholder="P0002"
                    id="codigo_producto"
                    className="h-12 mt-3 border p-3"
                    onChange={(e) => {
                    setCodigoProducto(e.currentTarget.value);
                    }}
                    value={codigo_producto}
                />
                </div>
        
                <div className="mt-12">
                    <label htmlFor="file" className="font-bold">
                        Ficha técnica
                    </label>
                    <FileUpload
                        ref={fileRef}
                        accept=".pdf"
                        chooseLabel="Seleccionar"
                        maxFileSize={5000000}
                        customUpload
                        auto
                        uploadHandler={handleFileUpload}
                    />
                </div>

                <div className="">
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
                    labelSubmit={isEditing ? 'Actualizar' : 'Subir ficha técnica'}
                    onSubmit={uploadFile}
                    onCancel={onCancel}
                />

        </div>
  );
}
