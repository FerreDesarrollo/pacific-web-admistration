import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { UserType } from '../../../types';
import { IconField } from 'primereact/iconfield';
import { InputIcon } from 'primereact/inputicon';
import { CiSearch } from 'react-icons/ci';
import { InputText } from 'primereact/inputtext';
import { SetStateAction, useState } from 'react';
import { IoMdAdd } from 'react-icons/io';
import { Toolbar } from 'primereact/toolbar';
import { MdDelete } from 'react-icons/md';
import Swal from 'sweetalert2';


interface TablaCotizacionesProps {
  data: UserType[];
  setIsVisible: (value: SetStateAction<boolean>) => void
  deleteUsuario : (id: number) => void
}

export default function TablaUsuarios({ data,setIsVisible,deleteUsuario }: TablaCotizacionesProps) {
  const [globalFilter, setGlobalFilter] = useState<string>('');

  const header = (
    <div className='flex items-center justify-end'>
      <IconField iconPosition="left">
          <InputIcon><CiSearch/></InputIcon>
          <InputText type="search" placeholder="Buscar..."
              onInput={(e) => { const target = e.target as HTMLInputElement; setGlobalFilter(target.value); }}
              className="p-4 border px-12 "/>
      </IconField>
    </div>
  )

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
  
  const actionBodyTemplate = (rowData: UserType) => {
    return (
        <div className="flex">
            <button className="border rounded-full p-4 text-red-400 border-red-300 
                hover:text-red-600 hover:border-red-500 transition-all duration-300 ease-in-out"
                onClick={() =>{deleteFunction(rowData.id !== undefined ? rowData.id : 0)}}>
                <MdDelete />
            </button>
        </div>
    );
  };  

  const deleteFunction = (id: number) => {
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
              deleteUsuario(id);
            }
        });
  };
  return (
    <div className="card h-auto w-full">
      <h1 className='text-2xl font-bold mb-5'>Usuarios</h1> 
      <Toolbar start={leftToolbarTemplate}/>
      <DataTable 
        value={data} 
        header={header} 
        className="text-base w-full" 
        globalFilter={globalFilter}
        stripedRows paginator rows={10} paginatorClassName="mt-5" 
        emptyMessage = {'No hay usuarios disponibles.'}
      >
          <Column field="id" header="Id" sortable />
          <Column field="name" header="Nombre" sortable />
          <Column field="username" header="Usuario" sortable/>
          <Column body={actionBodyTemplate} exportable={false} style={{ minWidth: '12rem' }} header="Acciones"></Column>
      </DataTable>
    </div>
  )
}
