import { useEffect, useState } from "react"
import { MarcasType } from "../../../types"
import { deleteMarcas, getAllMarcas } from "../../../api/marcas"
import Swal from "sweetalert2"
import { DataTable } from "primereact/datatable"
import { Column } from "primereact/column"
import ModalLoading from "../../common/ModalLoading"
import { IconField } from "primereact/iconfield"
import { InputIcon } from "primereact/inputicon"
import { InputText } from "primereact/inputtext"
import { CiSearch } from "react-icons/ci"
import { MdDelete } from "react-icons/md"
import { FaEdit } from "react-icons/fa"
import { Toolbar } from "primereact/toolbar"
import { IoMdAdd } from "react-icons/io"
import ModalMarcas from "./ModalMarcas"
import { deleteImage } from "../../../api/imagesPublicaciones"
import { API_BASE, errorAlert, successAlert } from "../../../utils/utils"

export default function ShowMarcas() {
  const [data,setData] = useState<MarcasType[]>([] as MarcasType[])
  const [globalFilter, setGlobalFilter] = useState<string>('');
  const [isLoadingModal, setIsLoadingModal] = useState(false);
  const [isLoadingTabla, setIsLoadingTlaba] = useState(false);
  const [isModalData,setIsModalData] = useState(false)
  const [dataForm,setDataForm] = useState<MarcasType>()
  const [option,setOption] = useState('')  

  useEffect (() => {
    const getData = async () => {
      try {
        setIsLoadingTlaba(true)
        const response = await getAllMarcas()
        if (response.error === false){
          setData(response.body)
        } else{
          errorAlert("Error: "+ response.body)
        }
      } catch (error) {
        console.error("Error interno: ",error)
      }finally{
        setIsLoadingTlaba(false)
      }
    }
    getData()
  },[])

  const header = (
    <div className="flex flex-wrap gap-2 align-items-center justify-content-between">
      <h4 className="m-0 flex-1 text-2xl">Tabla de Marcas</h4>
      <IconField iconPosition="left">
        <InputIcon><CiSearch/></InputIcon>
        <InputText type="search" placeholder="Buscar..." 
          onInput={(e) => {const target = e.target as HTMLInputElement; setGlobalFilter(target.value);}}  
          className="p-4 border px-14"/>
      </IconField>

    </div>    
  );

  const representativeBodyTemplate = (rowData : MarcasType) => {
    const data = rowData;

    return (
        <div className="">
            <img alt={data.name} src={`${API_BASE}${data.image}`} width="82" className="rounded-md"/>
        </div>
    );
  };

  const deleteFetch = async(dataForm : MarcasType) => {
      try {
          const responseDeleteImage = await deleteImage(dataForm.image,"images/marcas")
          if(responseDeleteImage.error === false){
            const response = await deleteMarcas(dataForm.id)
            //console.log(response)
            if(response.error == false){
                successAlert("Elemento eliminado correctamente")
                setData(data.filter(item => item.id !== dataForm.id))
            }else{
                errorAlert("Ocurrio un error intente nuevamente")
            }
          }
      } catch (error) {
          console.error("Error interno ", error )
          errorAlert("Error interno : " + error ) 
      }
  }
  
  const deleteFunction = (data : MarcasType) => {
      Swal.fire({
        title: "Estas seguro?",
        text: "Esta acción es irreversible!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        cancelButtonText : "Cancelar",
        confirmButtonText: "Si, deseo borrarlo"
        }).then((result) => {
        if (result.isConfirmed) {
            deleteFetch(data)
        }
      });        
   }
  
  const leftToolbarTemplate = () => {
      return (
            <div className="flex flex-wrap gap-10">
                <button className=" bg-appBase-500 text-white rounded-lg p-3 space-x-1 w-[170px] justify-center
                      flex items-center hover:bg-appBase-600 transition-all duration-300 ease-in-out"
                    onClick={()=>{addFunction()}}>
                    <IoMdAdd/>
                    <p>Agregar</p>
                </button>
            </div>
      );
  };
      
  const actionBodyTemplate = (rowData: MarcasType) => {
    return (
        <div className="flex space-x-2 p-4">
            <button className="border rounded-full p-4 text-red-400 border-red-300 
                    hover:text-red-600 hover:border-red-500 transition-all duration-300 ease-in-out"
              onClick={() => {deleteFunction(rowData)}}>
              <MdDelete/>
            </button>

            <button className="border rounded-full p-4 text-appBase-400 border-appBase-300 
                    hover:text-appBase-600 hover:border-appBase-500 transition-all duration-300 ease-in-ou hover:text-app-base-500 hover:border;-app-base-400"
              onClick={()=>{editFunction(rowData)}}>
              <FaEdit/>
            </button>
        </div>
    );
  };
  
  const editFunction = (rowData : MarcasType) => {
      setDataForm( rowData )
      setIsModalData(true)
      setOption('edit')
  }

  const addFunction = () => {
      setDataForm({} as MarcasType);
      setIsModalData(true)
      setOption('add')
  }
  
            
  return (
    <section className='p-6 bg-white rounded-lg shadow-md font-poppins text-base h-auto mt-32 md:mt-0'>
        <div className='p-6'>
            <h1 className='text-3xl font-bold mb-4'>Marcas</h1>
            <div>
              <Toolbar start={leftToolbarTemplate}/>
              <DataTable value={data} tableStyle={{ minWidth: '50rem' }}  className="text-base mt-16" 
                  paginator rows={10} rowsPerPageOptions={[5, 10, 25, 50]} rowHover header={header} globalFilter={globalFilter}
                  loading = {isLoadingTabla} emptyMessage = {'No hay datos disponibles'}>
                <Column field="name" header="Nombre"></Column>
                <Column field="description" header="Descripción"></Column>
                <Column field="categorias" header="Categorias" style={{ maxWidth: '15rem' }} className="text-pretty"></Column>
                <Column header="Imagen" field="image" style={{ minWidth: '14rem' }} body={representativeBodyTemplate}/>
                <Column body={actionBodyTemplate} exportable={false} style={{ minWidth: '12rem' }} header="Acciones"></Column>
              </DataTable>
            </div>
        </div>
        <ModalLoading isLoading={isLoadingModal}/>
        <ModalMarcas 
          isVisible={isModalData} 
          onHide={()=>{setIsModalData(false)}}
          items = {data} 
          data={dataForm} option={option} load={setIsLoadingModal} setData={setData}/>
    </section>
  )
}
