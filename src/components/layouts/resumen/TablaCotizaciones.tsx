import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { CotizacionType } from '../../../types';
import { IconField } from 'primereact/iconfield';
import { InputIcon } from 'primereact/inputicon';
import { CiSearch } from 'react-icons/ci';
import { InputText } from 'primereact/inputtext';
import { useState } from 'react';


interface TablaCotizacionesProps {
  data: CotizacionType[];
}

export default function TablaCotizaciones({ data }: TablaCotizacionesProps) {
  const [globalFilter, setGlobalFilter] = useState<string>('');
  const header = (
    <div className='flex items-center justify-end'>
      <IconField iconPosition="left">
          <InputIcon><CiSearch/></InputIcon>
          <InputText type="search" placeholder="Buscar..."
              onInput={(e) => { const target = e.target as HTMLInputElement; setGlobalFilter(target.value); }}
              className="p-4 border px-12 rounded-3xl"/>
      </IconField>
    </div>
  )

  
  return (
    <div className="card h-auto w-full">
      <h1 className='text-2xl font-bold mb-5'>Cotizaciones del día actual</h1> 
      <DataTable 
        value={data} 
        header={header} 
        className="text-base w-full" 
        globalFilter={globalFilter}
        stripedRows paginator rows={10} paginatorClassName="mt-5" 
        emptyMessage = {'No hay cotizaciones para el día de hoy.'}
      >
          <Column field="numero_cotizacion" header="Número" sortable />
          <Column field="solicitante" header="Solicitante" sortable />
          <Column field="estatus" header="Estatus" sortable/>
          <Column field="estado_solicitante" header="Estado" sortable/>
          <Column 
            field="fecha_creacion" 
            header="Hora" 
            sortable
            body={(rowData) => new Date(rowData.fecha_creacion).toLocaleTimeString('ES-mx', {
              hour: '2-digit',
              minute: '2-digit',          
            })}
          />
          <Column 
            field="total_productos" 
            header="Total Productos" 
            sortable
            body={(rowData) => rowData.total_productos ?? '0'}
          />
      </DataTable>
    </div>
  )
}
