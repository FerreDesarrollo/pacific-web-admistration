import { useEffect, useState } from "react";
import { deleteProducto, getAllProductos } from "../../../api/productos";
import { ProductosGetType, ProductosType } from "../../../types";
import ModalLoading from "../../common/ModalLoading";
import "primereact/resources/primereact.min.css";
import "primereact/resources/themes/lara-light-blue/theme.css";
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { MdDelete } from "react-icons/md";
import { FaEdit, FaEye } from "react-icons/fa";
import { InputText } from "primereact/inputtext";
import { CiSearch } from "react-icons/ci";
import { IconField } from 'primereact/iconfield';
import { InputIcon } from 'primereact/inputicon';
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import EditProductModal from "./ModalProductos";
import { deleteImageProductos } from "../../../api/imagenesProductos";

export default function ShowProductos() {
    const [data, setData] = useState<ProductosType[]>([] as ProductosType[]);
    const [isLoading, setIsLoading] = useState(false);
    const [isLoadingTable, setIsLoadingTable] = useState(false);
    const [globalFilter, setGlobalFilter] = useState<string>('');
    const [isModalData, setIsModalData] = useState(false);
    const [dataForm, setDataForm] = useState<ProductosType>();
    const navigate = useNavigate(); 

    useEffect(() => {
        const getData = async () => {
            try {
                setIsLoadingTable(true);
                const response = await getAllProductos();
                setData(response.body);
            } catch (error) {
                console.error("Error interno: " + error);
            } finally {
                setIsLoadingTable(false);
            }
        };

        getData()
    }, []);

    const errorAlert = (text: string) => {
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: `${text}`,
        });
    };

    const successAlert = (text: string) => {
        Swal.fire({
            title: "Éxito!",
            text: `${text}`,
            icon: "success"
        });
    };

    const deleteFetch = async (rowData: ProductosGetType) => {
        try {
            setIsLoading(true);
            const responseImage = await deleteImageProductos(rowData.codigo_interno)
            if(!responseImage.error){
                const response = await deleteProducto(rowData.id);
                if (response.error === false) {
                    successAlert("Elemento eliminado correctamente");
                    setData(data.filter(item => item.id !== rowData.id))
                } else {
                    errorAlert("Ocurrió un error, intente nuevamente");
                }
            }else{
                errorAlert(responseImage.body.message)
            }
            
        } catch (error) {
            console.error("Error interno ", error);
            errorAlert("Error interno: " + error);
        } finally {
            setIsLoading(false);
        }
    };

    const deleteFunction = (rowData: ProductosGetType) => {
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

    const editFunction = (rowData: ProductosGetType) => {
        setDataForm({
            ...rowData,
            tecnologias: rowData.tecnologias.split(";")
        });
        setIsModalData(true);
        //console.log(dataForm)
    };

    const previewFunction = (id: number | undefined) => {
        if (id) {
            navigate(`/productos/${id}`); // Redirige a la página de vista previa con el ID
        }
    };

    const actionBodyTemplate = (rowData: ProductosGetType) => {
        return (
            <div className="flex space-x-2 p-4">
                {/* Botón de Vista Previa */}
                <button className="border rounded-full p-4 text-blue-400 border-blue-300 
                    hover:text-blue-600 hover:border-blue-500 transition-all duration-300 ease-in-out"
                    onClick={() => { previewFunction(rowData.id) }}>
                    <FaEye />
                </button>

                {/* Botón de Editar */}
                <button className="border rounded-full p-4 text-appBase-400 border-appBase-300 
                     hover:text-appBase-600 hover:border-appBase-500 transition-all duration-300 ease-in-out"
                    onClick={() => { editFunction(rowData) }}>
                    <FaEdit />
                </button>

                {/* Botón de Eliminar */}
                <button className="border rounded-full p-4 text-red-400 border-red-300 
                    hover:text-red-600 hover:border-red-500 transition-all duration-300 ease-in-out"
                    onClick={() => { deleteFunction(rowData) }}>
                    <MdDelete />
                </button>
            </div>
        );
    };

    const header = (
        <div className="flex flex-wrap gap-2 align-items-center justify-content-between">
            <h4 className="m-0 flex-1 text-2xl">Tabla de Productos</h4>
            <IconField iconPosition="left">
                <InputIcon><CiSearch /></InputIcon>
                <InputText type="search" placeholder="Buscar..."
                    onInput={(e) => { const target = e.target as HTMLInputElement; setGlobalFilter(target.value); }}
                    className="p-4 border px-14" />
            </IconField>
        </div>
    );

    return (
        <section className="p-6 bg-white rounded-lg shadow-md font-poppins text-base h-auto mt-32 md:mt-0">
            <div className="p-6">
                <h1 className="text-3xl font-bold mb-4">Productos</h1>
                <div id="card-main">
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
                            paginatorClassName="flex justify-center space-x-2 p-4 bg-gray-100 rounded-lg"
                            paginatorLeft={<span className="text-xl font-semibold">Páginas:</span>}
                            emptyMessage = {'No hay productos agregados. Agregue uno para ver aquí.'}
                            loading = {isLoadingTable}
                        >
                            <Column field="codigo_interno" header="Código Interno" style={{ minWidth: '10rem' }}></Column>
                            <Column field="linea" header="Línea" style={{ minWidth: '12rem' }}></Column>
                            <Column field="categoria" header="Categoría" style={{ minWidth: '12rem' }}></Column>
                            <Column field="nombre" header="Nombre" style={{ minWidth: '12rem' }}></Column>
                            <Column body={actionBodyTemplate} exportable={false} style={{ minWidth: '12rem' }} header="Acciones"></Column>
                        </DataTable>
                    </div>
                </div>
            </div>
            {dataForm && <EditProductModal visible={isModalData} onHide={()=>{setIsModalData(!isModalData)}} initialData={dataForm} items={data} setItems={setData}/>}
            <ModalLoading isLoading={isLoading} />
        </section>
    );
}