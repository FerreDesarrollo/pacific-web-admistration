/*
  ** Nota : Este componente es un modal genérico para editar datos.
  ** Se puede utilizar para editar cualquier tipo de entidad, como clientes, productos, etc.
  ** autor : Isaac Lopez
  ** fecha : 25/07/2025
*/

import { useEffect, useState } from "react";
import Table, { ColumnConfig } from "../../common/Table";
import { deleteGarantia, getAllGarantias } from "../../../api/garantias";
import { GarantiasResponse } from "../../../types";
import ActionsButton from "../../common/ActionsButton";
import { confirmAlert, errorAlert, successAlert } from "../../../utils/utils";

export default function ShowGarantias() {
    const [globalFilter,setGlobalFilter] = useState ('')
    const [loading,setLoading] = useState(false)
    const [error,setError] = useState('')
    const [data,setData] = useState<GarantiasResponse[]>([] as GarantiasResponse[])

    useEffect(() => {
        const fetchData = async() => {
            try {
                setLoading(true)
                setError('')
                const response = await getAllGarantias()
                if(response.status === 200){
                    setData(response.body)         
                }
            } catch (error : any) {
                console.error("Error interno: ",error)
                setError(error.message)
            }finally{
                setLoading(false)
            }
        }
       fetchData() 
    },[])

    const handleDelete = async(id: number) => {
      confirmAlert('¿Estás seguro de eliminar esta garantía?').then(async (result) => {
        if (result.isConfirmed) {
          try {
            setLoading(true);
            const response = await deleteGarantia(id);
            if (response.status === 200) {
              setData((prev) => prev.filter(item => item.id !== id));
              successAlert('Garantía eliminada correctamente.');
            } else {
              errorAlert('Error al eliminar la garantía: ' + response.body);
            }
          } catch (error: any) {
            errorAlert('Error interno: ' + error.message);
          } finally {
            setLoading(false);
          }
        }
      })
    }
    
    const columnsTable: ColumnConfig<GarantiasResponse>[] = [
        {field: 'id', header: 'Id' },
        {field: 'solicitante', header: 'Solicitante' },
        {field: 'telefono', header: 'Teléfono'},
        {field: 'email', header: 'Correo'},
        {field: 'equipo', header: 'Equipo'},
        {field: 'no_serie', header: 'No. Serie'},
        {field: 'fecha_compra', header: 'Fecha/Compra',body : (rowData) => {return (new Date(rowData.fecha_compra).toLocaleDateString())}},
        {field: 'lugar_compra', header: 'Lugar/Compra'},
        {field: 'id' , header: 'Acciones', body: (rowData) => {
            return (
                <div className="flex justify-center">
                  <ActionsButton type="delete" onClick={() => {handleDelete(rowData.id)}}/>
                </div>
            );
          }
        }
    ];

  return (
    <section className='p-6 bg-white rounded-lg shadow-md font-poppins text-base h-auto mt-32 md:mt-0'>
      <h1 className="text-3xl font-bold mb-12 mt-12">Garantias</h1>
      {error &&
        <div className="w-full bg-red-50 p-2">
            <p className="text-lg font-medium text-red-900">Error : {error}</p>
        </div>
      }
      <Table
        data={data}
        columns={columnsTable}
        globalFilter={globalFilter}
        setGlobalFilter={setGlobalFilter}
        searchPlaceholder="Buscar..."
        emptyMessage="No hay garantias disponibles."
        rows={10}
        stripedRows={true}
        paginator={true}
        responsive={true}
        className="w-full rounded-2xl"
        loading={loading}        
      />
    </section>
  )
}
