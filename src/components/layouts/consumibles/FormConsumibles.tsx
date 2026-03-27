import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { ApiResponseStringType, getNameMarcas } from "../../../api/marcas";
import { InputText } from 'primereact/inputtext';
import { ConsumiblesType } from "../../../types";
import { Dropdown } from "primereact/dropdown";
import { addConsumible, updateConsumible } from "../../../api/consumibles";
import { errorAlert, successAlert } from "../../../utils/utils";
import { FileUpload } from "primereact/fileupload";
import { updateImage, uploadImage } from "../../../api/imagesPublicaciones";
import { Chips } from "primereact/chips";
import DoubleButton from "../../common/DoubleButton";


interface FormConsumiblesProps {
    setIsLoading: (value: SetStateAction<boolean>) => void,
    form : ConsumiblesType
    handleChange : (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
    handleDropdownChange: (name: keyof ConsumiblesType, value: string) => void
    action : number //accion 1 es para guardar y accion 2 es para actualizar
    onHide?: () => void;
    resetData?: () => void
    fileRef? : React.RefObject<null>
    items ?: ConsumiblesType[]
    setItems ?: Dispatch<SetStateAction<ConsumiblesType[]>>
    showCancelButton ?: boolean;

}

export default function FormConsumibles({
    setIsLoading,
    form,
    handleChange,
    handleDropdownChange,
    action,
    onHide,
    resetData,
    items,
    setItems,
    showCancelButton = false,
    fileRef} : FormConsumiblesProps) {
  const [nameMarcas, setNameMarcas] = useState<ApiResponseStringType[]>([]);
  const [categorias,setCategorias] = useState<String[]>([])
  const [file, setFile] = useState<File>({name:'',size:0,type:'',lastModified:0} as File);
  const [codigosProductos,setCodigosProductos] = useState(form.codigo_producto ? form.codigo_producto.split(";") : [])
  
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
    getNameMarcasFetch()
  }, []);

  useEffect(() => {
    const marcaSeleccionada = nameMarcas.find(marca => marca.name === form.linea);
  
    if (marcaSeleccionada) {
      const categoriasArray = marcaSeleccionada.categorias_consumibles ? marcaSeleccionada.categorias_consumibles.split(';') : [];
      setCategorias(categoriasArray.length > 0 ? categoriasArray : ["Sin categorías disponibles"]);
    } else {
      setCategorias([]);
    }
  }, [form.linea, nameMarcas]);

  const handdleSave = () => {
    switch (action) {
        case 1 : 
            if(!form.nombre || !form.codigo_interno || !codigosProductos || !form.linea || !form.modelo){
                errorAlert("Ingrese todos los datos")
            return }
            fetchSave()
            break
        case 2 : 
            fetchUpdate()
            onHide && onHide()
            break
    }
  }

  // Consulta para guardar la informacion
  const fetchSave = async() => {
    try {
        setIsLoading(true)
        const responseImage = await uploadImage(file, {},"images/consumibles");
        if(!responseImage.error){
          const response = await addConsumible({...form , imagen : responseImage.body.imageUrl , codigo_producto : codigosProductos.join(';')})
          if(response.error === false){
              //console.log(response.body)
              successAlert("Consumible subido exitosamente")
              resetData&& resetData()
              resetData && setCodigosProductos([])
          }
        }else{
          errorAlert("Error al cargar imagen")
        }
    } catch (error) {
        console.error("Error interno: ", error)
        errorAlert("Error interno: " + error)
    }finally{
        setIsLoading(false)
    }
  }

  // Consulta para actualizar
  const fetchUpdate	= async() => {
    try {
        setIsLoading(true)
        if(file.size > 0){
          const responseImage = await updateImage(form.imagen,file, {},"images/consumibles");
          if(!responseImage.error){
            const response = await updateConsumible({...form, imagen : responseImage.body.imageUrl , codigo_producto : codigosProductos.join(";")})
            if(response.error === false){
                successAlert("Consumible e imagen actualizados exitosamente")
                items&&
                setItems&&
                setItems(items.map(item => item.id === form.id ? 
                          {...form , imagen : responseImage.body.imageUrl, codigo_producto : codigosProductos.join(";")} : item))
            }
          }else{
            errorAlert("Error al cargar imagen")
          }
        }else{
          const response = await updateConsumible({...form , codigo_producto : codigosProductos.join(";")})
          if(!response.error){
            successAlert("Consumible actualizado exitosamente")
            items&&
            setItems&&
            setItems(items.map(item => item.id === form.id ? {...form , codigo_producto : codigosProductos.join(";")} : item))
          }else{
            errorAlert("Error al actualizar")
          }
        }
        
        
    } catch (error) {
        console.error("Error interno: ",error)
        errorAlert("Error interno: "+error)
    }finally{
      setIsLoading(false)
    }
  }
  /*
    useEffect(() => {
      console.log(codigosProductos)
      console.log(codigosProductos.join(';'))
    },[codigosProductos])
  */
  return (
    <div className="flex flex-col gap-10 text-base">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
              <label className="block font-semibold mb-3">Linea o marca del consumible</label>
              <Dropdown 
                  value={form.linea} 
                  onChange={(e) => handleDropdownChange("linea",e.value)} 
                  options={nameMarcas.map((item) => item.name)} 
                  optionLabel="name" 
                  placeholder="Selecciona la linea o marca del producto" 
                  className="w-full h-[3.2em]" />
          </div>
          <div>
                <label className="block font-semibold mb-3">Categoría</label>
                <Dropdown
                  name="categoria"
                  value={form.categoria}
                  onChange={(e) => handleDropdownChange('categoria', e.value)}
                  options={categorias}
                  placeholder="Seleccione la categoría"
                  className="w-full h-[3.2em]"
                />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
              <label className="block font-semibold mb-3">Nombre del consumible</label>
              <InputText
                  name="nombre"
                  value={form.nombre}
                  onChange={handleChange}
                  className="w-full border h-[3.2em] p-3"
                  placeholder="Ingrese el nombre del consumible"
              />
          </div>
          <div>
              <label className="block font-semibold mb-3">Codigo del consumible</label>
              <InputText
                  name="codigo_interno"
                  value={form.codigo_interno}
                  onChange={handleChange}
                  className="w-full border h-[3.2em] p-3"
                  placeholder="Ingrese el codigo del consumible"
              />
          </div>
          <div>
              <label className="block font-semibold mb-3">Modelo del consumible</label>
              <InputText
                  name="modelo"
                  value={form.modelo}
                  onChange={handleChange}
                  className="w-full border h-[3.2em] p-3"
                  placeholder="Ingrese el modelo del consumible"
              />
          </div>
        </div>

        <div className="flex flex-col gap-10">
          <div>
              <label className="block font-semibold mb-3">Codigo de los productos compatibles</label>
              {/* @ts-ignore */}
              <Chips value={codigosProductos} onChange={(e) => setCodigosProductos(e.value)} 
                separator="," className="w-full" placeholder="P0108,P0055"/>

          </div>
          <div>
              <label className="block font-semibold">Imagen del consumible</label>
              <FileUpload
                  ref={fileRef}
                  accept="image/*"
                  maxFileSize={5000000} //5MB PER IMAGE LIMIT
                  customUpload
                  auto
                  uploadHandler={(e) => setFile(e.files[0])}
                  chooseLabel="Seleccionar imagen"
              />
          </div> 
        </div>

        <DoubleButton
          labelSubmit={action === 1 ? 'Guardar' : 'Actualizar'}
          onSubmit={handdleSave}
          showCancelButton={showCancelButton}
          onCancel={onHide}
        />
        
    </div>
    
  )
}
