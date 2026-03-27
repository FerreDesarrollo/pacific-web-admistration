import { useEffect, useState } from "react"
import { deleteFichasTecnicas, getAllFichasTecnicas } from "../../../../api/fichasTecnicas"
import { FichasTecnicasType } from "../../../../types"
import { Toolbar } from "primereact/toolbar"
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { MdDelete } from "react-icons/md";
import { FaEdit, FaEye } from "react-icons/fa";
import { IconField } from "primereact/iconfield";
import { InputIcon } from "primereact/inputicon";
import { CiSearch } from "react-icons/ci";
import { InputText } from "primereact/inputtext";
import { IoMdAdd } from "react-icons/io";
import ModalFichasTecnicas from "./ModalFichasTecnicas";
import Swal from "sweetalert2";
import { API_BASE, errorAlert, successAlert } from "../../../../utils/utils";
import ModalLoading from "../../../common/ModalLoading";

export default function CrudFichasTecnicas() {
  const [data,setData] = useState<FichasTecnicasType[]>([] as FichasTecnicasType[])
  const [globalFilter, setGlobalFilter] = useState<string>('');
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [selectedItem, setSelectedItem] = useState<FichasTecnicasType | undefined>(undefined);
  const [isLoad, setIsLoad] = useState<boolean>(false);
  const [isLoadingModal,setIsLoadingModal] = useState(false)
  
  useEffect(() => {
    const getData = async () => {
      try {
        setIsLoad(true)
        const response = await getAllFichasTecnicas()
        //console.log(response)
        setData(response.body)
      } catch (error) {
        console.error("Error interno: ",error)
      }finally{
        setIsLoad(false)
      }
    }
    getData()
  },[])

  const deleteFetch = async (id: number) => {
    try {
      setIsLoadingModal(true)
      const response = await deleteFichasTecnicas(id)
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
  
  const haddlePreview = ( url : string) => {
    window.open(API_BASE+"/"+url, '_blank');
  }

  const handleEdit = (item: FichasTecnicasType) => {
    setSelectedItem(item);
    setIsVisible(true);
  };

  const actionBodyTemplate = (rowData: FichasTecnicasType) => {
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
          onClick={() => {handdleDelete(rowData.id)}}>
          <MdDelete/>
        </button>

      </div>
    );
  };

  const header = (
    <div className="flex flex-wrap gap-2 align-items-center justify-content-between">
      <h4 className="m-0 flex-1 text-3xl font-bold">Fichas tecnicas</h4>
      <IconField iconPosition="left">
        <InputIcon><CiSearch/></InputIcon>
        <InputText type="search" placeholder="Buscar..." 
          onInput={(e) => {const target = e.target as HTMLInputElement; setGlobalFilter(target.value);}}  
          className="p-4 border px-14"/>
      </IconField>

    </div>    
  );

  const representativeBodyTemplate = (rowData : FichasTecnicasType) => {
    const data = rowData;
    return (
        <div className="">
            <img alt={data.id + data.codigo_producto} src={`${API_BASE}/${data.url_portada}`} width="82" className="rounded-md"/>
        </div>
    );
  };  

  const updateTableData = (newItem: FichasTecnicasType, isEditing: boolean) => {
    if (isEditing) {
      setData(data.map(item => item.id === newItem.id ? newItem : item));
    } else {
      setData([...data, newItem]);
    }
  };

  return (
    <div className="p-16 bg-white rounded-lg shadow-md font-poppins text-base h-auto mt-32 md:mt-0">
      <ModalFichasTecnicas
        isVisible={isVisible}
        onHide={() => {
          setIsVisible(false);
          setSelectedItem(undefined);
        }}
        selectedItem={selectedItem}
        updateTableData={updateTableData}
        setIsLoadingModal={setIsLoadingModal}
      />
      <ModalLoading isLoading = {isLoadingModal}/>
        <div>
          <Toolbar start={leftToolbarTemplate}></Toolbar>
          <DataTable 
            value={data} paginator rows={10} rowsPerPageOptions={[5, 10, 25, 50]} 
            rowHover header={header} globalFilter={globalFilter} className="font-poppins text-pretty text-base"
            loading = {isLoad}
            emptyMessage = {'Sin registros agregue para ver aquí'}
            >
            <Column field="id" header="ID"></Column>
            <Column field="codigo_producto" header="Codigo del producto"></Column>
            <Column field="url_archivo" header="URL"></Column>
            <Column field="url_portada" header="Portada" body={representativeBodyTemplate}></Column>
            <Column body={actionBodyTemplate} exportable={false} style={{ minWidth: '12rem' }} header="Acciones"></Column>
          </DataTable>
          
        </div>
    </div>
  )
}
