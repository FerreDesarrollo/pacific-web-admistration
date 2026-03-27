import { useEffect, useState } from "react";
import { ProductosType } from "../../../types";
import ModalLoading from "../../common/ModalLoading";
import { ApiResponseStringType, getNameMarcas } from "../../../api/marcas";
import ProductFormSteps from "./ProductFormSteps";
import { addProducto } from "../../../api/productos";
import { uploadImageProducto } from "../../../api/imagenesProductos";
import { successAlert } from "../../../utils/utils";

export default function AddProduct() {
  const [form, setForm] = useState<ProductosType>({} as ProductosType);
  const [nameMarcas, setNameMarcas] = useState<ApiResponseStringType[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [categorias, setCategorias] = useState<string[]>([]);
  const [imagenPortada , setImagenPortada] = useState<File>({name:'',size:0,type:'',lastModified:0} as File);
  const [imagenPortada2 , setImagenPortada2] = useState<File>({name:'',size:0,type:'',lastModified:0} as File);
  const [imagenCaracteristicas , setImagenCaracteristicas] = useState<File>({name:'',size:0,type:'',lastModified:0} as File);
  

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleDropdownChange = (name: keyof ProductosType, value: string) => {
    setForm(prev => ({ ...prev, [name]: value }));
    
  };

  useEffect(() => {
    const getNameMarcasFetch = async () => {
      try {
        setIsLoading(true)
        const response = await getNameMarcas();
        setNameMarcas(response.body);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };
    getNameMarcasFetch()
    
  }, []);

  useEffect(() => {
    const marcaSeleccionada = nameMarcas.find(marca => marca.name === form.linea);
  
    if (marcaSeleccionada) {
      const categoriasArray = marcaSeleccionada.categorias ? marcaSeleccionada.categorias.split(';') : [];
      setCategorias(categoriasArray.length > 0 ? categoriasArray : ["Sin categorías disponibles"]);
    } else {
      setCategorias([]);
    }
  }, [form.linea, nameMarcas]);
  
  const resetData = () => {
    setForm({} as ProductosType)
  }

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

  const subirDatos = async () => {
    const dataImageRecord = {
      imagenP : imagenPortada,
      imagenP2 : imagenPortada2,
      imagenC : imagenCaracteristicas,
      subcarpeta : form.codigo_interno
    }
    let datosRecord = {
      ...form,
      imagenPortada : '',
      imagenPortada2 : '',
      imagenCaracteristicas : ''
    }
    //console.log(dataImageRecord)
    try {
      setIsLoading(true)
      const responseImage = await uploadImageProducto(dataImageRecord)
      if(!responseImage.error){
        datosRecord.imagenPortada = responseImage.body.data.imagenP
        datosRecord.imagenPortada2 = responseImage.body.data.imagenP2
        datosRecord.imagenCaracteristicas = responseImage.body.data.imagenC
      }
      const response = await addProducto(datosRecord)
      if(!response.error) {
        successAlert(response.body.message)
        resetData()
        setActiveStep(0)
        //console.log(response)
      }else{
        console.error("Error:",response)
      }
    } catch (error) {
      console.error("Error interno: ",error)
    }finally{
      setIsLoading(false)
    }
  }

  return (
    <div className='p-6 bg-white rounded-lg shadow-md font-poppins text-xl h-auto mt-32 md:mt-0'>
      <div className='p-6'>
        <h1 className="text-3xl font-bold mb-16 text-center md:text-start">Agregar un nuevo producto</h1>
        
        <ProductFormSteps
          form={form}
          nameMarcas={nameMarcas}
          categorias={categorias}
          activeStep={activeStep}
          handleChange={handleChange}
          handleDropdownChange={handleDropdownChange}
          setActiveStep={setActiveStep}
          option={1}
          handleFileUpload={handleFileUpload}
          handleSubirDatos={subirDatos}
        />
      </div>
      
      <ModalLoading isLoading={isLoading} />
    </div>
  );
}