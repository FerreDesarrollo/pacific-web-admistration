import { IoMdAdd } from "react-icons/io";
import { useCrudBanners } from "../../../hooks/useCrudBanners"
import { API_BASE } from "../../../utils/utils";
import { BannerResponse } from "../../../types";
import { MdDelete } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { useMemo, useState } from "react";
import { Toolbar } from "primereact/toolbar";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { IconField } from "primereact/iconfield";
import { InputIcon } from "primereact/inputicon";
import { InputText } from "primereact/inputtext";
import { CiSearch } from "react-icons/ci";
import ModalEdit, { FieldConfig } from "../../common/ModalEdit";

export default function ShowBanners() {
    const {banners,loading,error, updateBannerFetch,addNewBanner,deleteFetch} = useCrudBanners();
    const [globalFilter, setGlobalFilter] = useState<string>('');
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [bannerSelected, setBannerSelected] = useState<BannerResponse>({} as BannerResponse);
    const [action, setAction] = useState<string>('add');
    

    if (!loading) {
        console.log("Banners:", banners);
    }
    
    if (error) {
        return <div>Error: {error}</div>;
    } 

    const leftToolbarTemplate = () => {
        return (
            <div className="flex flex-wrap gap-10">
                <button className=" bg-appBase-500 text-white rounded-lg p-3 space-x-1 w-[170px] justify-center
                        flex items-center hover:bg-appBase-600 transition-all duration-300 ease-in-out"
                    onClick={()=>{setIsModalVisible(true); setAction('add'); setBannerSelected({} as BannerResponse);}}>
                    <IoMdAdd/>
                    <p>Agregar</p>
                </button>
            </div>
        );
    };

    const header = (
        <div className="flex flex-wrap gap-2 align-items-center justify-content-between">
          <h4 className="m-0 flex-1 text-2xl">Tabla de Banners</h4>
          <IconField iconPosition="left">
            <InputIcon><CiSearch/></InputIcon>
            <InputText type="search" placeholder="Buscar..." 
              onInput={(e) => {const target = e.target as HTMLInputElement; setGlobalFilter(target.value);}}  
              className="p-4 border px-14"/>
          </IconField>
    
        </div>    
    );
        
    const actionBodyTemplate = (rowData: BannerResponse) => {
        return (
            <div className="flex space-x-2 p-4">
                <button className="border rounded-full p-4 text-red-400 border-red-300 
                        hover:text-red-600 hover:border-red-500 transition-all duration-300 ease-in-out"
                    onClick={() => {deleteFetch(rowData.id)}}>
                    <MdDelete/>
                </button>

                <button className="border rounded-full p-4 text-appBase-400 border-appBase-300 
                        hover:text-appBase-600 hover:border-appBase-500 transition-all duration-300 ease-in-ou hover:text-app-base-500 hover:border;-app-base-400"
                    onClick={()=>{setBannerSelected(rowData);setAction('edit');setIsModalVisible(true); }}>
                    <FaEdit/>
                </button>
            </div>
        );
    };
    const representativeBodyTemplate = (rowData : BannerResponse) => {
        const data = rowData;
    
        return (
            <div className="">
                <img alt={data.imagen} src={`${API_BASE}${data.imagen}`} width="82" className="rounded-md"/>
            </div>
        );
    };

    const dataEditFields = useMemo((): FieldConfig<BannerResponse>[] => [
        {
            name: 'orden',
            label: 'Orden',
            type: 'dropdown',
            required: true,
            placeholder: 'Escoja el orden que tendrá el banner',
            options: Array.from({ length: 6 }, (_, i) => ({ label: (i + 1).toString(), value: i + 1 })),
        },
        {
            name : 'activo',
            label: 'Activo',
            type: 'dropdown',
            placeholder : 'Seleciona una opción',
            options: [
                { label: 'Si', value: 1 },
                { label: 'No', value: 0 }
            ],
        },
        {
            name: 'imagen',
            label: 'Imagen',
            type: 'image',
            required: true,
            placeholder: 'Seleccionar imagen',
            accept: 'image/*',
        }
    ], []);

    const nuevoBanner = (values : BannerResponse) => {
        const data = {...values, fecha_creacion: new Date().toISOString()};
        addNewBanner(data)
        setIsModalVisible(false);
    }

    const editarBanner = (values : BannerResponse) => {
        const data = {
            id: values.id,
            orden: values.orden,
            activo: values.activo,
            imagen: values.imagen === bannerSelected.imagen ? '' : values.imagen
        }
        updateBannerFetch({...data, fecha_creacion : bannerSelected.fecha_creacion})
        setIsModalVisible(false)
    }

    
  return (
    <section className='p-6 bg-white rounded-lg shadow-md font-poppins text-base h-auto mt-32 md:mt-0'>
        <div className='p-2'>
            <h1 className='text-3xl font-bold mb-4'>Banners</h1>
            <div>
              <Toolbar start={leftToolbarTemplate}/>
              <DataTable value={banners} tableStyle={{ minWidth: '50rem' }}  className="text-base mt-16" 
                  paginator rows={10} rowsPerPageOptions={[5, 10, 25, 50]} rowHover header={header} globalFilter={globalFilter}
                  loading = {loading} emptyMessage = {'No hay datos disponibles'}>
                <Column field="orden" header="Orden"></Column>
                <Column field="activo" header="Activo" body={(rowData : BannerResponse) => { return (rowData.activo ? 'Si' : 'No')} }></Column>
                <Column header="Imagen" field="image" body={representativeBodyTemplate}/>
                <Column
                    header="Fecha/Creación"
                    body={(rowData: BannerResponse) => {
                        return new Date(rowData.fecha_creacion).toLocaleDateString('es-ES', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                        });
                    }}
                ></Column>
                <Column body={actionBodyTemplate} exportable={false} header="Acciones"></Column>
              </DataTable>
            </div>

            <ModalEdit<BannerResponse>
                visible={isModalVisible}
                onHide={() => setIsModalVisible(false)}
                title={action === 'add' ? 'Agregar Banner' : 'Editar Banner'}
                fields={dataEditFields}
                data={bannerSelected}
                onSubmit={(values) => {
                    action === 'add' ? nuevoBanner(values) : editarBanner(values);
                }}
            />
        </div>

    </section>
  )
}
