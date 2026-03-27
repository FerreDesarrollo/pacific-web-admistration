import { useEffect, useState } from 'react'
import { ConsumiblesType } from '../../../types'
import ModalLoading from '../../common/ModalLoading'
import { deleteConsumible, getAllConsumibles } from '../../../api/consumibles'
import { API_BASE, errorAlert, successAlert } from '../../../utils/utils'
import { Column } from 'primereact/column'
import { DataTable } from 'primereact/datatable'
import { IconField } from 'primereact/iconfield'
import { InputIcon } from 'primereact/inputicon'
import { InputText } from 'primereact/inputtext'
import { CiSearch } from 'react-icons/ci'
import { FaEdit } from 'react-icons/fa'
import { MdDelete } from 'react-icons/md'
import Swal from 'sweetalert2'
import ModalConsumibles from './ModalConsumibles'
import { deleteImage } from '../../../api/imagesPublicaciones'

export default function ShowConsumibles() {
    const [isLoading,setIsLoading] = useState(false)
    const [isLoadingTabla,setIsLoadingTabla] = useState(false)
    const [data,setData] = useState<ConsumiblesType[]>([] as ConsumiblesType[])
    const [globalFilter, setGlobalFilter] = useState<string>('');
    const [dataForm,setDataForm] = useState<ConsumiblesType>({} as ConsumiblesType)
    const [isVisibleModal,setIsVisibleModal] = useState(false)
    useEffect(() => {
        const getData = async () => {
            try {
                setIsLoadingTabla(true)
                const response = await getAllConsumibles()
                if(response.error === false){
                    //console.log(response.body)
                    setData(response.body)
                }
            } catch (error) {
                console.error("Error interno: " ,error)
            }finally{
                setIsLoadingTabla(false)
            }
        }
        getData()
    },[])

    const header = (
        <div className="flex flex-wrap gap-2 align-items-center justify-content-between">
            <h4 className="m-0 flex-1 text-2xl">Tabla de consumibles</h4>
            <IconField iconPosition="left">
                <InputIcon><CiSearch /></InputIcon>
                <InputText type="search" placeholder="Buscar..."
                    onInput={(e) => { const target = e.target as HTMLInputElement; setGlobalFilter(target.value); }}
                    className="p-4 border px-14" />
            </IconField>
        </div>
    );

    const deleteFetch = async (rowData: ConsumiblesType) => {
        try {
            setIsLoading(true);
            const responseDeleteImage = await deleteImage(rowData.imagen,"images/consumibles")
            if(!responseDeleteImage.error){
                const response = await deleteConsumible(rowData.id);
                if (response.error === false) {
                    successAlert("Elemento eliminado correctamente");
                    setData(data.filter(item => item.id !== rowData.id))
                } else {
                    errorAlert("Ocurrió un error, intente nuevamente");
                }
            }
        } catch (error) {
            console.error("Error interno ", error);
            errorAlert("Error interno: " + error);
        } finally {
            setIsLoading(false);
        }
    };

    const deleteFunction = (rowData: ConsumiblesType) => {
        Swal.fire({
            title: "¿Estás seguro?",
            text: "Esta acción es irreversible!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            cancelButtonText: "Cancelar",
            confirmButtonText: "Sí, deseo borrarlo"
        }).then((result) => {
            if (result.isConfirmed) {
                deleteFetch(rowData);
            }
        });
    };

    const handdleEdit = (rowData: ConsumiblesType) => {
        setDataForm(rowData)
        setIsVisibleModal(true)
    }
    const actionBodyTemplate = (rowData: ConsumiblesType) => {
        return (
            <div className="flex space-x-2 p-4">
                {/* Botón de Editar */}
                <button className="border rounded-full p-4 text-appBase-400 border-appBase-300 
                     hover:text-appBase-600 hover:border-appBase-500 transition-all duration-300 ease-in-out"
                    onClick={() => {handdleEdit(rowData)}}>
                    <FaEdit />
                </button>

                {/* Botón de Eliminar */}
                <button className="border rounded-full p-4 text-red-400 border-red-300 
                    hover:text-red-600 hover:border-red-500 transition-all duration-300 ease-in-out"
                    onClick={() =>{deleteFunction(rowData)}}>
                    <MdDelete />
                </button>
            </div>
        );
    };
  const representativeBodyTemplate = (rowData : ConsumiblesType) => {
    const data = rowData;

    return (
        <div className="">
            <img alt={data.nombre} src={`${API_BASE}${data.imagen}`} className="rounded-lg w-28 shadow-md shadow-neutral-100"/>
        </div>
    );
 };    

  return (
    <section className='p-6 bg-white rounded-lg shadow-md font-poppins text-xl h-auto mt-32 md:mt-0'>
        <div className='p-6'>
            <h1 className='text-3xl font-bold'>Consumibles</h1>
            <div>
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
                        paginatorTemplate="PrevPageLink PageLinks NextPageLink"
                        paginatorClassName="flex justify-center space-x-2 p-4 bg-gray-100 rounded-lg"
                        paginatorLeft={<span className="text-xl font-semibold">Páginas:</span>}
                        paginatorRight={null}
                        emptyMessage = 'No hay datos por mostrar agregue para ver aquí'
                        loading = {isLoadingTabla}
                    >
                        <Column field="codigo_interno" header="Código Interno" style={{ minWidth: '10rem' }}></Column>
                        <Column field="nombre" header="Nombre" style={{ minWidth: '12rem' }}></Column>
                        <Column field="modelo" header="Modelo" style={{ minWidth: '12rem' }}></Column>
                        <Column field="linea" header="Linea" style={{ minWidth: '12rem' }}></Column>
                        <Column field="codigo_producto" header="Producto compatible" style={{ minWidth: '12rem' }}></Column>
                        <Column header="Imagen" field="imagen" style={{ minWidth: '14rem' }} body={representativeBodyTemplate}/>
                        <Column body={actionBodyTemplate} exportable={false} style={{ minWidth: '12rem' }} header="Acciones"></Column>
                    </DataTable>
                </div>
            </div> 
        </div>
        <ModalConsumibles 
            isVisible={isVisibleModal} 
            data={dataForm} 
            onHide={() => setIsVisibleModal(false)} 
            setIsLoading={setIsLoading} 
            setForm={setDataForm} 
            items={data}
            setItems={setData}
        />
        <ModalLoading isLoading={isLoading}/>
    </section>
  )
}
