import { useEffect, useState } from "react"
import { ArchivosType } from "../../../../types"
import { deleteCatalogo, getAllCatalogos } from "../../../../api/catalogo"
import { Toolbar } from "primereact/toolbar"
import { DataTable } from "primereact/datatable"
import { Column } from "primereact/column"
import { IconField } from "primereact/iconfield"
import { InputIcon } from "primereact/inputicon"
import { CiSearch } from "react-icons/ci"
import { InputText } from "primereact/inputtext"
import { FaEdit, FaEye } from "react-icons/fa"
import { MdDelete } from "react-icons/md"
import { API_BASE, errorAlert, successAlert } from "../../../../utils/utils"
import { IoMdAdd } from "react-icons/io"
import ModalCatalogo from "./ModalCatalogo"
import Swal from "sweetalert2"
import ModalLoading from "../../../common/ModalLoading"

export default function CrudCatalogo() {
  const [data,setData] = useState<ArchivosType[]>([] as ArchivosType[])
  const [isLoadingTable,setIsLoadingTable] = useState(false)
  const [globalFilter, setGlobalFilter] = useState<string>('');
  const [isVisible,setIsVisible] = useState(false)
  const [selectedItem, setSelectedItem] = useState<ArchivosType | undefined>(undefined);
  const [isLoadingModal,setIsLoadingModal] = useState(false)

  useEffect(() => {
    const getData = async () => {
        try {
            setIsLoadingTable(true)
            const reponse = await getAllCatalogos()
            if(!reponse.error){
                //console.log(reponse.body)
                setData(reponse.body)
            }
        } catch (error) {
            console.error('Error interno', error as Error )
        }finally{
            setIsLoadingTable(false)
        }
    }
    getData()
  },[])
  
  const header = (
      <div className="flex flex-wrap gap-2 align-items-center justify-content-between">
        <h4 className="m-0 flex-1 text-3xl font-bold">Catalogos</h4>
        <IconField iconPosition="left">
          <InputIcon><CiSearch/></InputIcon>
          <InputText type="search" placeholder="Buscar..." 
            onInput={(e) => {const target = e.target as HTMLInputElement; setGlobalFilter(target.value);}}  
            className="p-4 border px-14"/>
        </IconField>
      </div>    
  );
  
  const actionBodyTemplate = (rowData: ArchivosType) => {
      return (
        <div className="flex space-x-2 p-4">
          <button className="border rounded-full p-4 text-blue-400 border-blue-300 
                hover:text-blue-600 hover:border-blue-500 transition-all duration-300 ease-in-out"
                onClick={() => {haddlePreview(rowData.url_archivo)}}>
                <FaEye />
          </button>            
          
          <button className="border rounded-full p-4 text-appBase-400 border-appBase-300 
                  hover:text-appBase-600 hover:border-appBase-500 transition-all duration-300 ease-in-ou hover:text-app-base-500 hover:border;-app-base-400"
            onClick={() => handleEdit(rowData)}>
            <FaEdit/>
          </button>
  
          <button className="border rounded-full p-4 text-red-400 border-red-300 
                  hover:text-red-600 hover:border-red-500 transition-all duration-300 ease-in-out"
            onClick={() => handdleDelete(rowData.id)}>
            <MdDelete/>
          </button>
  
        </div>
      );
  };
  
  const representativeBodyTemplate = (rowData : ArchivosType) => {
      const data = rowData;
      return (
          <div className="">
              <img alt={data.fecha + "" + data.id} src={`${API_BASE}/${data.url_portada}`} width="82" className="rounded-md"/>
          </div>
      );
  };
  
  const leftToolbarTemplate = () => {
      return (
          <div className="flex flex-wrap gap-10 mb-8">
              <button className=" bg-appBase-500 text-white rounded-lg p-3 space-x-1 w-[170px] justify-center
                        flex items-center hover:bg-appBase-600 transition-all duration-300 ease-in-out"
                  onClick={()=>{setIsVisible(true)}}>
                  <IoMdAdd/>
                  <p>Agregar</p>
              </button>
          </div>
      );
  };

  const updateTableData = (newItem: ArchivosType, isEditing: boolean) => {
    if (isEditing) {
      setData(data.map(item => item.id === newItem.id ? newItem : item));
    } else {
      setData([...data, newItem]);
    }
  };

  const handleEdit = (item: ArchivosType) => {
    setSelectedItem(item);
    setIsVisible(true);
  };

  const deleteFetch = async (id: number) => {
    try {
      setIsLoadingModal(true)
      const response = await deleteCatalogo(id)
      if (response.error === true) {
        errorAlert("Error: "+ response.body.message)
      }else{
        successAlert(response.body.message)
        setData(data.filter(item => item.id !== id))
      }
    } catch (error) {
      console.error("Error interno: ",error)
      errorAlert("Error interno: " + error)
    }finally{
        setIsLoadingModal(false)
    }
  }

  const handdleDelete = (id: number) => {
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
  const haddlePreview = ( url : string) => {
    window.open(API_BASE+"/"+url, '_blank');
  }  
  return (
    <div className="p-16 bg-white rounded-lg shadow-md font-poppins text-base h-auto mt-32 md:mt-0">
        <ModalLoading isLoading = {isLoadingModal} />
        <div>
            <ModalCatalogo
                isVisible={isVisible}
                onHide={() => {
                setIsVisible(false);
                setSelectedItem(undefined);
                }}
                selectedItem={selectedItem}
                updateTableData={updateTableData}
                setIsLoadingModal={setIsLoadingModal}
            />            
            <Toolbar start={leftToolbarTemplate}></Toolbar>
            <DataTable 
                value={data} paginator rows={10} rowsPerPageOptions={[5, 10, 25, 50]} 
                rowHover header={header} globalFilter={globalFilter} className="font-poppins text-pretty text-base"
                loading = {isLoadingTable}
                emptyMessage = {'Sin registros agregue para ver aquí'}
                >
                <Column field="id" header="ID"></Column>
                <Column field="url_archivo" header="URL"></Column>
                <Column field="edicion" header="Edición"></Column>
                <Column field="fecha" header="Fecha"></Column>
                <Column field="url_portada" header="Portada" body={representativeBodyTemplate}></Column>
                <Column body={actionBodyTemplate} exportable={false} style={{ minWidth: '12rem' }} header="Acciones"></Column>
            </DataTable>            
        </div>
    </div>
  )
}
