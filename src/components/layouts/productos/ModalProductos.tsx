import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { Dialog } from "primereact/dialog";
import { ProductosType } from "../../../types";
import ModalLoading from "../../common/ModalLoading";
import { ApiResponseStringType, getNameMarcas } from "../../../api/marcas";
import ProductFormSteps from "./ProductFormSteps";
import { updateImageProducto } from "../../../api/imagenesProductos";
import { updateProducto } from "../../../api/productos";
import { successAlert } from "../../../utils/utils";

interface EditProductModalProps {
  visible: boolean;
  onHide: () => void;
  initialData: ProductosType;
  setItems : Dispatch<SetStateAction<ProductosType[]>>
  items: ProductosType[]
}

export default function EditProductModal({ visible, onHide, initialData,setItems,items }: EditProductModalProps) {
  const [form, setForm] = useState<ProductosType>(initialData);
  const [nameMarcas, setNameMarcas] = useState<ApiResponseStringType[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [categorias, setCategorias] = useState<string[]>([]);
  const [imagenPortada , setImagenPortada] = useState<File>({name:'',size:0,type:'',lastModified:0} as File);
  const [imagenPortada2 , setImagenPortada2] = useState<File>({name:'',size:0,type:'',lastModified:0} as File);
  const [imagenCaracteristicas , setImagenCaracteristicas] = useState<File>({name:'',size:0,type:'',lastModified:0} as File);

  

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleDropdownChange = (name: keyof ProductosType, value: string) => {
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    const getNameMarcasFetch = async () => {
      try {
        setIsLoading(true);
        const response = await getNameMarcas();
        setNameMarcas(response.body);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };
    getNameMarcasFetch();
  }, []);

  useEffect(() => {
    //console.log("Linea seleccionada : ",form.linea)
    const marcaSeleccionada = nameMarcas.find(marca => marca.name === form.linea);
    if (marcaSeleccionada) {
      const categoriasArray = marcaSeleccionada.categorias ? marcaSeleccionada.categorias.split(';') : [];
      setCategorias(categoriasArray.length > 0 ? categoriasArray : ["Sin categorías disponibles"]);
    } else {
      setCategorias([]);
    }
  }, [form.linea, nameMarcas]);

  
  useEffect(() => {
    setForm(initialData);
  }, [initialData]);

  const handleFileUpload = (event: any, metodo: string) => {
    switch (metodo){
      case 'ImagenP' :
        setImagenPortada(event.files[0]);
      break;
      case 'ImagenP2' :
        setImagenPortada2(event.files[0]);
      break; 
      case 'ImagenC' :
        setImagenCaracteristicas(event.files[0]);
      break;           
    }
  }

  const actualizarDatos = async () => {
    const dataImagesRecord = {
      imagenP : imagenPortada.size > 0 && imagenPortada,
      imagenP2 : imagenPortada2.size > 0 && imagenPortada2,
      imagenC : imagenCaracteristicas.size > 0 && imagenCaracteristicas,
      imagenPortada : form.imagenPortada,
      imagenPortada2 : form.imagenPortada2,
      imagenCaracteristicas : form.imagenCaracteristicas,
      subcarpeta : form.codigo_interno
    }
    let dataRecord  = {
      ...form
    }
    try {
      if(imagenPortada.size > 0 || imagenPortada2.size > 0 || imagenCaracteristicas.size > 0 ){
        const responseImage = await updateImageProducto(dataImagesRecord)
        if(!responseImage.error){
          //console.log(responseImage.body)
          dataRecord.imagenPortada = responseImage.body.data.imagenP ? responseImage.body.data.imagenP : dataRecord.imagenPortada
          dataRecord.imagenPortada2 = responseImage.body.data.imagenP2 ? responseImage.body.data.imagenP2 : dataRecord.imagenPortada2
          dataRecord.imagenCaracteristicas = responseImage.body.data.imagenC ? responseImage.body.data.imagenC : dataRecord.imagenCaracteristicas
        }
      }

      const response = await updateProducto(dataRecord)
      if(!response.error){
        successAlert(response.body.message)
        setItems(items.map(item => item.id === response.body.data.id ? response.body.data : item));
        setActiveStep(0)
        onHide()
        
      }
    } catch (error) {
      console.error('Error interno: ',error)
    }
  }
  return (
    <Dialog visible={visible} onHide={onHide} header="Editar Producto" modal className="w-3/4">
      <div className="p-6">
        <ProductFormSteps
          form={form}
          nameMarcas={nameMarcas}
          categorias={categorias}
          activeStep={activeStep}
          handleChange={handleChange}
          handleDropdownChange={handleDropdownChange}
          setActiveStep={setActiveStep}
          option={2}
          handleFileUpload={handleFileUpload}
          handleSubirDatos={actualizarDatos}
        />
      </div>
      <ModalLoading isLoading={isLoading}/>
    </Dialog>
  );
}
