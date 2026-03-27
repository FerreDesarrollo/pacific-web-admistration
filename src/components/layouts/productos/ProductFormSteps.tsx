import { Steps } from 'primereact/steps';
import { InputText } from 'primereact/inputtext';
import { Dropdown } from 'primereact/dropdown';
import { InputTextarea } from 'primereact/inputtextarea';
import { ProductosType, TecnologiasType } from '../../../types';
import { ApiResponseStringType } from '../../../api/marcas';
import { MultiSelect } from 'primereact/multiselect';
import { tecnologiasPacific, tecnologiasXtools, tecnologiasXtoolsPro } from '../../../data/tecnologias';
import { useEffect, useRef, useState } from 'react';
import { FileUpload } from 'primereact/fileupload';
import { errorAlert } from '../../../utils/utils';

interface ProductFormStepsProps {
  form: ProductosType;
  nameMarcas: ApiResponseStringType[];
  categorias: string[];
  activeStep: number;
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  handleDropdownChange: (name: keyof ProductosType, value: string) => void;
  setActiveStep: (step: number) => void;
  option : number;
  handleFileUpload: (event: any, metodo: string) => void
  handleSubirDatos : () => void
}

const ProductFormSteps = ({
  form,
  nameMarcas,
  categorias,
  activeStep,
  handleChange,
  handleDropdownChange,
  setActiveStep,
  handleFileUpload,
  handleSubirDatos,
  option
}: ProductFormStepsProps) => {
  const steps = [
    { label: 'Información Básica' },
    { label: 'Introducción' },
    { label: 'Detalles Técnicos' },
    { label: 'Cargar imagenes' },
  ];

  const [tecnologias, setTecnologias] = useState<TecnologiasType[]>([]);
  const fileRef = useRef(null);
  

  useEffect(() => {

    switch (form.linea) {
      case 'PACIFIC STANDARD':
        setTecnologias(tecnologiasPacific);
        break;
      case 'XTOOLS PRO':
        setTecnologias(tecnologiasXtoolsPro);
        break;
      case 'XTOOLS':
        setTecnologias(tecnologiasXtools);
        break;
    }
  }, [form.linea]);


  const validateFirstStep = () => {
    if (!form.nombre) {
      errorAlert('Por favor ingrese el nombre del producto.');
      return false;
    }
    if (!form.codigo_interno) {
      errorAlert('Por favor ingrese el código del producto.');
      return false;
    }
    if (!form.linea) {
      errorAlert('Por favor seleccione la línea o marca.');
      return false;
    }
    if (!form.categoria) {
      errorAlert('Por favor seleccione la categoría.');
      return false;
    }
    return true;
  };

  const handleNextButtonClick = () => {
    if (activeStep === steps.length - 1) {
      handleSubirDatos();
      if (fileRef && fileRef.current) {
        // @ts-ignore: Object is possibly 'null'.
        fileRef.current.clear(); 
      }
    } else {
      if (activeStep === 0 && !validateFirstStep()) {
        return;
      }
      setActiveStep(activeStep + 1);
    }
  };

  const renderStepContent = () => {
    switch (activeStep) {
      case 0:
        return (
          <div className="flex flex-col gap-4">
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
              <div>
                <label className="block font-semibold mb-3">Nombre del producto</label>
                <InputText
                  name="nombre"
                  value={form.nombre}
                  onChange={handleChange}
                  className="w-full h-[50px] px-3 border mb-5"
                  placeholder="Ingrese el nombre del producto"
                />
              </div>

              <div>
                <label className="block font-semibold mb-3">Codigo del producto</label>
                <InputText
                  name="codigo_interno"
                  value={form.codigo_interno}
                  onChange={handleChange}
                  className="w-full h-[50px] px-3 border mb-5"
                  placeholder="Ingrese el codigo del producto"
                />
              </div>  
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold mb-3">Linea o Marca</label>
                <Dropdown
                  name="linea"
                  value={form.linea}
                  onChange={(e) => handleDropdownChange('linea', e.value)}
                  options={nameMarcas.map((item) => item.name)}
                  placeholder="Seleccione la línea"
                  className="w-full border h-[50px] mb-5"
                />
              </div>

              <div>
                <label className="block font-semibold mb-3">Categoría</label>
                <Dropdown
                  name="categoria"
                  value={form.categoria}
                  onChange={(e) => handleDropdownChange('categoria', e.value)}
                  options={categorias}
                  placeholder="Seleccione la categoría"
                  className="w-full border h-[50px] mb-5"
                />
              </div>
            </div>
            

          </div>
        );

      case 1:
        return (
          <div className="flex flex-col gap-4">
            <div>
              <label className="block font-semibold mb-3">Introducción</label>
              <InputTextarea
                name="introduccion"
                value={form.introduccion}
                onChange={handleChange}
                className="w-full p-4 border mb-5 h-96"
                placeholder="Ingrese la introducción"
                rows={5}
              />
            </div>
          </div>
        );

        case 2:
          return (
            <div className="flex flex-col gap-4">
              <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                <div>
                    <label className="block font-semibold mb-3">Descripción</label>
                    <InputTextarea
                      name="descripcion"
                      value={form.descripcion}
                      onChange={handleChange}
                      className="w-full p-4 border mb-5"
                      placeholder="Ingrese la descripción"
                      rows={5}
                    />
                  </div>
        
                  <div>
                    <label className="block font-semibold mb-3">Características</label>
                    <InputTextarea
                      name="caracteristicas"
                      value={form.caracteristicas}
                      onChange={handleChange}
                      className="w-full p-4 border mb-5"
                      placeholder="Ingrese las características"
                      rows={5}
                    />
                  </div>
              </div>

              <div>
                <label className="block font-semibold mt-3 mb-3">Tecnologías</label>
                <MultiSelect
                  value={option === 2 ? form.tecnologias.join(";").length > 0 ? form.tecnologias : [] : form.tecnologias} // Usa un array vacío como valor por defecto
                  onChange={(e) => handleDropdownChange('tecnologias', e.value)}
                  options={tecnologias.map((item) => item.nombre)}
                  placeholder="Selecciona las tecnologías que tiene el producto"
                  maxSelectedLabels={6}
                  className="w-full h-16 flex items-center border mb-5"
                />
              </div>

              <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                <div>
                    <label className="block font-semibold mb-3">Ventajas</label>
                    <InputTextarea
                      name="ventajas"
                      value={form.ventajas}
                      onChange={handleChange}
                      className="w-full p-4 border mb-5"
                      placeholder="Ingrese las ventajas"
                      rows={5}
                    />
                  </div>
        
                  <div>
                    <label className="block font-semibold mb-3">Accesorios Incluidos</label>
                    <InputTextarea
                      name="accesorios_incluidos"
                      value={form.accesorios_incluidos || ''}
                      onChange={handleChange}
                      className="w-full p-4 border mb-5"
                      placeholder="Ingrese los accesorios incluidos"
                      rows={5}
                    />
                  </div>
              </div>


              <div>
                <label className="block font-semibold mb-3">Aplicaciones Recomendadas</label>
                <InputTextarea
                  name="aplicaciones_recomendadas"
                  value={form.aplicaciones_recomendadas || ''}
                  onChange={handleChange}
                  className="w-full p-4 border mb-5"
                  placeholder="Ingrese las aplicaciones recomendadas"
                  rows={5}
                />
              </div>
          </div>
          );
        case 3 :
          return(
            <div className='flex flex-col mt-10'>
              <div>
                <label className="block font-semibold mb-10">Imagen portada del producto</label>
                <FileUpload
                  accept="image/*"
                  cancelLabel="Cancelar"
                  uploadLabel="Subir imagen"
                  maxFileSize={5000000}
                  customUpload
                  auto
                  uploadHandler={(e:any) => handleFileUpload(e,"ImagenP")}
                  chooseLabel="Seleccionar imagen"
                />
              </div>
              <div>
                <label className="block font-semibold mb-10">Imagen del producto 2</label>
                <FileUpload
                  accept="image/*"
                  cancelLabel="Cancelar"
                  uploadLabel="Subir imagen"
                  maxFileSize={5000000}
                  customUpload
                  auto
                  uploadHandler={(e:any) => handleFileUpload(e,"ImagenP2")}
                  chooseLabel="Seleccionar imagen"
                />
              </div>
              <div>
                <label className="block font-semibold mb-10">Imagen del producto 3</label>
                <FileUpload
                  cancelLabel="Cancelar"
                  uploadLabel="Subir imagen"
                  accept="image/*"
                  maxFileSize={5000000}
                  auto
                  customUpload
                  uploadHandler={(e:any) => handleFileUpload(e,"ImagenC")}
                  chooseLabel="Seleccionar imagen"
                />
              </div>
            </div>
          )

      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col gap-8 text-base text-slate-900">
      <Steps
        model={steps}
        activeIndex={activeStep}
        className="custom-steps"
        readOnly={false}
      />

      {renderStepContent()}

      <div className="flex justify-between mt-6">
        <button
          type="button"
          className="bg-slate-300 p-4 rounded-md disabled:bg-slate-100"
          disabled={activeStep === 0}
          onClick={() => setActiveStep(activeStep - 1)}
        >
          Anterior
        </button>

        <button
          type="button"
          className="bg-appBase-500 p-4 rounded-md text-white"
          onClick={handleNextButtonClick}
        >
          {activeStep === steps.length - 1 ? 'Guardar' : 'Siguiente'}
        </button>
      </div>
    </div>
  );
};

export default ProductFormSteps;