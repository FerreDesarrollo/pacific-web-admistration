import { IoMdAdd } from "react-icons/io";
import { MdDelete } from "react-icons/md";
import { FaEdit, FaEye } from "react-icons/fa";
import { useMemo, useState } from "react";
import { Toolbar } from "primereact/toolbar";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { IconField } from "primereact/iconfield";
import { InputIcon } from "primereact/inputicon";
import { InputText } from "primereact/inputtext";
import { CiSearch } from "react-icons/ci";
import { CertificadosCalidad } from "../../../../types";
import ModalEdit, { FieldConfig } from "../../../common/ModalEdit";
import { useCrudCertificados } from "../../../../hooks/useCrudCertificadosCalidad";
import { API_BASE } from "../../../../utils/utils";

export default function CrudCertificadosCalidad() {
    const {certificados,loading,error,addNewCertificado,updateCertificado,deleteCertificado} = useCrudCertificados()
    const [globalFilter, setGlobalFilter] = useState<string>('');
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [certificadoSelected, setCertificadoSelected] = useState<CertificadosCalidad>({} as CertificadosCalidad);
    const [action, setAction] = useState<string>('add');
    

    if (!loading) {
        //console.log("Certificados:", certificados);
    }
    
    if (error) {
        return <div>Error: {error}</div>;
    } 

    const haddlePreview = (url: string) => {
        window.open(API_BASE + "/" + url, "_blank");
    };
    const leftToolbarTemplate = () => {
        return (
            <div className="flex flex-wrap gap-10">
                <button className=" bg-appBase-500 text-white rounded-lg p-3 space-x-1 w-[170px] justify-center
                        flex items-center hover:bg-appBase-600 transition-all duration-300 ease-in-out"
                    onClick={()=>{setIsModalVisible(true); setAction('add'); setCertificadoSelected({} as CertificadosCalidad);}}>
                    <IoMdAdd/>
                    <p>Agregar</p>
                </button>
            </div>
        );
    };

    const header = (
        <div className="flex flex-wrap gap-2 align-items-center justify-content-between">
          <h4 className="m-0 flex-1 text-3xl">Certificados de calidad</h4>
          <IconField iconPosition="left">
            <InputIcon><CiSearch/></InputIcon>
            <InputText type="search" placeholder="Buscar..." 
              onInput={(e) => {const target = e.target as HTMLInputElement; setGlobalFilter(target.value);}}  
              className="p-4 border px-14"/>
          </IconField>
    
        </div>    
    );
        
    const actionBodyTemplate = (rowData: CertificadosCalidad) => {
        return (
            <div className="flex space-x-2 p-4">

                <button className="border rounded-full p-4 text-blue-400 border-blue-300 
                        hover:text-blue-600 hover:border-blue-500 transition-all duration-300 ease-in-out"
                  onClick={() => {rowData.url_archivo ? haddlePreview(rowData.url_archivo) : console.error("No cuenta con url")}}>
                  <FaEye />
                </button>
                <button className="border rounded-full p-4 text-appBase-400 border-appBase-300 
                        hover:text-appBase-600 hover:border-appBase-500 transition-all duration-300 ease-in-ou hover:text-app-base-500 hover:border;-app-base-400"
                    onClick={()=>{setCertificadoSelected(rowData);setAction('edit');setIsModalVisible(true);}}>
                    <FaEdit/>
                </button>
                <button className="border rounded-full p-4 text-red-400 border-red-300 
                        hover:text-red-600 hover:border-red-500 transition-all duration-300 ease-in-out"
                    onClick={() => {deleteCertificado(rowData.id)}}>
                    <MdDelete/>
                </button>
            </div>
        );
    };

    const dataEditFields = useMemo((): FieldConfig<CertificadosCalidad>[] => [
        {
            name : 'numero_lote',
            label: 'Numero del lote',
            type: 'text',
            required : true,
            placeholder : 'Ej: LOT-2024-001',
        },
        {
            name: 'certificado',
            label: 'Certificado de calidad',
            type: 'image',
            required: action === 'add' ? true : false,
            placeholder: 'Seleccionar un archivo',
            accept: '.pdf',
        }
    ], [action]);



    const nuevoCertificado = (values : CertificadosCalidad) => {
        const data = {...values};
        addNewCertificado(data)
        setIsModalVisible(false);
    }

    const editarCertificado = (values : CertificadosCalidad) => {
        const data = {
            id: values.id,
            numero_lote : values.numero_lote,
            certificado : values.certificado,
            fecha : certificadoSelected.fecha
        }
        updateCertificado(data)
        setIsModalVisible(false)
    }

    
  return (
    <section className='p-6 bg-white rounded-lg shadow-md font-poppins text-base h-auto mt-32 md:mt-0'>
        <div className='p-2'>
            <div>
              <Toolbar start={leftToolbarTemplate}/>
              <DataTable value={certificados} tableStyle={{ minWidth: '50rem' }}  className="text-base mt-16" 
                  paginator rows={10} rowsPerPageOptions={[5, 10, 25, 50]} rowHover header={header} globalFilter={globalFilter}
                  loading = {loading} emptyMessage = {'No hay datos disponibles'}>
                <Column field="id" header="ID"></Column>
                <Column field="numero_lote" header="Numero/Lote"></Column>
                <Column field="url_archivo" header="URL/Archivo"></Column>
                <Column
                    header="Fecha/Creación"
                    body={(rowData: CertificadosCalidad) => {
                        return new Date(rowData.fecha).toLocaleDateString('es-ES', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                        });
                    }}
                ></Column>
                <Column body={actionBodyTemplate} exportable={false} header="Acciones"></Column>
              </DataTable>
            </div>

            <ModalEdit<CertificadosCalidad>
                visible={isModalVisible}
                onHide={() => setIsModalVisible(false)}
                title={action === 'add' ? 'Agregar Certificado' : 'Editar Certificado'}
                fields={dataEditFields}
                data={certificadoSelected}
                onSubmit={(values) => {
                    action === 'add' ? nuevoCertificado(values) : editarCertificado(values);
                }}
            />
        </div>

    </section>
  )
}
