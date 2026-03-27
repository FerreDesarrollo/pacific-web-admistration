import { InputText } from "primereact/inputtext";
import { Dispatch, SetStateAction } from "react";
import DoubleButton from "../../../common/DoubleButton";

interface FormTutorialesProps {
    uploadDatos : () => void
    isEditing: boolean;
    setCodigoProducto: Dispatch<SetStateAction<string>>
    codigoProducto : string
    setUrl : Dispatch<SetStateAction<string>>
    url : string
    onCancel: () => void;
}

export default function FormTutoriales(
    {
        isEditing,
        setCodigoProducto,
        codigoProducto,
        setUrl,
        url,
        uploadDatos,
        onCancel
    }:FormTutorialesProps) {
  return (
        <div>
            <div className="flex flex-col">
                <label htmlFor="codigo_producto" className="font-bold">Código del producto</label>
                <InputText
                    placeholder="P0108"
                    id="codigo_producto"
                    className="p-4 mt-3 border"
                    onChange={(e) => {
                        setCodigoProducto(e.currentTarget.value);
                    }}
                    value={codigoProducto}
                />                
            </div>
            
            <div className="flex flex-col mt-12">
                <label htmlFor="url_archivo" className="font-bold">Enlace del video tutorial</label>
                <InputText
                    placeholder="https://youtube.com"
                    id="url_archivo"
                    className="p-4 mt-3 border"
                    onChange={(e) => {
                        setUrl(e.currentTarget.value);
                    }}
                    value={url}
                />                
            </div>

            <DoubleButton
                labelSubmit={isEditing ? 'Actualizar' : 'Subir datos'}
                onSubmit={uploadDatos}
                onCancel={onCancel}
            />

        </div>
  );
}
