import { useEffect, useState } from "react"
import { deleteDistribuidores, getAllDistribuidores } from "../../../api/distribuidores"
import { DistribuidoresType } from "../../../types"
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
import ModalDistribuidores from "./ModalDistribuidores";
import { errorAlert, successAlert } from "../../../utils/utils";

export default function ShowDistribuidores() {
    const [data,setData] = useState<DistribuidoresType[]>([] as DistribuidoresType[])
    const [isLoading,setIsLoading] = useState(false)
    const [isLoadingData,setIsLoadingData] = useState(false)
    const [globalFilter, setGlobalFilter] = useState<string>('');
    const [isModalData,setIsModalData] = useState(false)
    const [dataForm,setDataForm] = useState<DistribuidoresType>()
    const [option,setOption] = useState('')

    useEffect(() => {
        const getData = async () => {
            try {
                setIsLoadingData(true)
                const response = await getAllDistribuidores()
                setData(response.body)
            } catch (error) {
                console.error("error interno: " + error)
            }finally{
                setIsLoadingData(false)
            }
        }
        getData()
    },[])

    const deleteFetch = async(id:number | undefined) => {
        try {
            setIsLoading(true)
            const response = await deleteDistribuidores(id)
            //console.log(response)
            if(response.error == false){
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
    const editFunction = (rowData : DistribuidoresType) => {
        setDataForm( rowData )
        setIsModalData(true)
        setOption('edit')
    }

    const addFunction = () => {
        setDataForm({} as DistribuidoresType);
        setIsModalData(true)
        setOption('add')
    }



    const actionBodyTemplate = (rowData: DistribuidoresType) => {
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
            <h4 className="m-0 flex-1 text-2xl">Tabla de distribuidores</h4>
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
                <button className="bg-appBase-500 text-white rounded-lg p-3 space-x-1 w-[170px] justify-center
                      flex items-center hover:bg-appBase-600 transition-all duration-300 ease-in-out"
                    onClick={()=>{addFunction()}}>
                    <IoMdAdd/>
                    <p>Agregar</p>
                </button>
            </div>
        );
    };

  return (
    <section className="p-6 bg-white rounded-lg shadow-md font-poppins text-xl h-auto mt-32 md:mt-0">
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-4">Distribuidores</h1>
                <div id="card-main">
                    <Toolbar className="mb-4" start={leftToolbarTemplate}></Toolbar>
                    {/* Contenedor scrollable para dispositivos pequeños */}
                    <div className="overflow-x-auto">
                    <DataTable 
                            value={data} 
                            className="text-base mt-16 w-full"
                            paginator 
                            rows={10} 
                            rowsPerPageOptions={[5, 10, 25, 50]} 
                            rowHover 
                            header={header}
                            globalFilter={globalFilter}
                            emptyMessage = {"No hay distribuidores agregué para ver aquí"}
                            loading = {isLoadingData}
                            paginatorClassName="flex justify-center space-x-2 p-4 bg-gray-100 rounded-lg"
                            paginatorLeft={<span className="text-xl font-bold">Páginas:</span>}>
                            <Column field="id" header="ID" style={{ minWidth: '5rem' }}></Column>
                            <Column field="distribuidor" header="Distribuidor" style={{ minWidth: '12rem' }}></Column>
                            <Column field="telefono" header="Teléfono" style={{ minWidth: '10rem' }}></Column>
                            <Column field="direccion" header="Dirección" style={{ minWidth: '20rem', maxWidth: '30rem', wordWrap: 'break-word' }}></Column>
                            <Column field="estado" header="Estado" className="hidden md:table-cell" style={{ minWidth: '8rem' }}></Column>
                            <Column field="pais" header="País" className="hidden md:table-cell" style={{ minWidth: '8rem' }}></Column>
                            <Column body={actionBodyTemplate} exportable={false} style={{ minWidth: '10rem' }} header="Acciones"></Column>
                        </DataTable>
                    </div>
                </div>
        </div>

        <ModalDistribuidores isVisible={isModalData} 
            onHide={() => setIsModalData(false)} 
            distribuidor={dataForm} 
            option={option} items={data} setItems={setData} setIsLoading={setIsLoading}/>

        <ModalLoading isLoading={isLoading} />
    </section>
  )
}
