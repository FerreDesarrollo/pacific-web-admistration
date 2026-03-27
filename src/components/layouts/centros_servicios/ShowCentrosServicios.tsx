import { useEffect, useState } from "react"
import { CentrosServicioType} from "../../../types"
import ModalLoading from "../../common/ModalLoading"
import "primereact/resources/primereact.min.css";
import "primereact/resources/themes/lara-light-blue/theme.css";
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { MdDelete } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { InputText } from "primereact/inputtext";
import { CiSearch } from "react-icons/ci";
import { IconField } from 'primereact/iconfield';
import { InputIcon } from 'primereact/inputicon';
import { Toolbar } from 'primereact/toolbar';
import { IoMdAdd } from "react-icons/io";
import Swal from "sweetalert2";
import { deleteCentrosServicios, getAllCentrosServicios } from "../../../api/centrosServicios";
import ModalCentrosServicios from "./ModalCentrosServicios";
import { errorAlert, successAlert } from "../../../utils/utils";

export default function ShowCentrosServicios() {
    const [data,setData] = useState<CentrosServicioType[]>([] as CentrosServicioType[])
    const [isLoading,setIsLoading] = useState(false)
    const [isLoadingTable,setIsLoadingTable] = useState(false)
    const [globalFilter, setGlobalFilter] = useState<string>('');
    const [isModalData,setIsModalData] = useState(false)
    const [dataForm,setDataForm] = useState<CentrosServicioType>()
    const [option,setOption] = useState('')

    useEffect(() => {
        const getData = async () => {
            try {
                setIsLoadingTable(true)
                const response = await getAllCentrosServicios()
                setData(response.body)
            } catch (error) {
                console.error("error interno: " + error)
            }finally{
                setIsLoadingTable(false)
            }
        }
        getData ()
    },[])

    const deleteFetch = async(id:number | undefined) => {
        try {
            setIsLoading(true)
            const response = await deleteCentrosServicios(id)
            //console.log(response)
            if(response.error === false){
                successAlert("Elemento eliminado correctamente")
                setData(data.filter(item => item.id !== id))
            }else{
                errorAlert("Ocurrio un error intente nuevamente")
            }
        } catch (error) {
            console.error("Error interno ",error)
            errorAlert("Error interno : " + error)
        }finally{
            setIsLoading(false)
        }
    }
    const deleteFunction = (id:number | undefined) => {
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
            deleteFetch(id)
        }
        });        
    }
    const editFunction = (rowData : CentrosServicioType) => {
        setDataForm( rowData )
        setIsModalData(true)
        setOption('edit')
    }

    const addFunction = () => {
        setDataForm({} as CentrosServicioType);
        setIsModalData(true)
        setOption('add')
    }



    const actionBodyTemplate = (rowData: CentrosServicioType) => {
        return (
            <div className="flex space-x-2 p-4">
                <button className="border rounded-full p-4 text-red-400 border-red-300 
                    hover:text-red-600 hover:border-red-500 transition-all duration-300 ease-in-out"
                    onClick={() => {deleteFunction(rowData.id)}}>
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
    const header = (
        <div className="flex flex-wrap gap-2 align-items-center justify-content-between">
            <h4 className="m-0 flex-1 text-3xl">Tabla de centros de servicios</h4>
            <IconField iconPosition="left">
                <InputIcon><CiSearch/></InputIcon>
                <InputText type="search" placeholder="Buscar..." 
                    onInput={(e) => {const target = e.target as HTMLInputElement; setGlobalFilter(target.value);}}  
                    className="p-4 border px-14"/>
            </IconField>

    </div>    
    );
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

  return (
    <section className="p-6 bg-white rounded-lg shadow-md font-poppins text-base h-auto mt-32 md:mt-0">
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-4">Centros de servicio</h1>
            <div id="card-main">
                <Toolbar className="mb-4" start={leftToolbarTemplate}></Toolbar>
                <DataTable value={data} tableStyle={{ minWidth: '50rem' }}  
                    className="text-base mt-16" paginator rows={10} 
                    rowsPerPageOptions={[5, 10, 25, 50]} rowHover header={header} globalFilter={globalFilter}
                    emptyMessage={'No hay centros de servicio agregue para ver aquí.'}
                    loading = {isLoadingTable}
                >
                    <Column field="nombre" header="Nombre"></Column>
                    <Column field="telefono" header="Telefono"></Column>
                    <Column field="direccion" header="Dirección"></Column>
                    <Column field="estado" header="Estado"></Column>
                    <Column field="pais" header="País"></Column>
                    <Column body={actionBodyTemplate} exportable={false} style={{ minWidth: '12rem' }} header="Acciones"></Column>
                </DataTable>
            </div>
        </div>
        <ModalCentrosServicios 
            isVisible={isModalData} 
            onHide={()=>{setIsModalData(false)}} 
            data={dataForm} 
            option={option} 
            setIsLoading={setIsLoading}
            setItems={setData}
            items={data}
        />
        <ModalLoading isLoading={isLoading}/>
    </section>
  )
}
