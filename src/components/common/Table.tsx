/*
   ** Tabla componente reutilizable usando PrimeReact Libreria
   ** Incluye busqueda, paginacion, filas rayadas, diseño responsivo y soporte para expansión de filas
   ** Autor: Isaac Lopez
   ** Fecha: 14/08/2025
*/
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { IconField } from 'primereact/iconfield';
import { InputIcon } from 'primereact/inputicon';
import { CiSearch } from 'react-icons/ci';
import { InputText } from 'primereact/inputtext';
import type { ReactNode } from 'react';
import type { DataTableValue } from 'primereact/datatable';

interface ColumnConfig<T extends DataTableValue = DataTableValue> {
  field?: keyof T | 'expander';
  header?: string;
  sortable?: boolean;
  body?: (rowData: T) => ReactNode;
  style?: React.CSSProperties;
  className?: string;
  hidden?: boolean;
  responsive?: 'sm' | 'md' | 'lg' | 'xl';
  expander?: boolean;
}

interface TableProps<T extends DataTableValue> {
  data: T[];
  columns: ColumnConfig<T>[];
  setGlobalFilter: (value: string) => void;
  globalFilter: string;
  searchPlaceholder?: string;
  emptyMessage?: string;
  rows?: number;
  stripedRows?: boolean;
  paginator?: boolean;
  responsive?: boolean;
  className?: string;
  loading : boolean;
  expandedRows?: any;
  onRowToggle?: (e: any) => void;
  rowExpansionTemplate?: (data: T) => React.ReactNode;
  dataKey?: string;
  headerTitle ?: string;
  tablaId ?: string;
}

export default function Table<T extends DataTableValue = DataTableValue>({
  data,
  columns,
  setGlobalFilter,
  globalFilter,
  searchPlaceholder = "Buscar...",
  emptyMessage = "No hay datos disponibles.",
  rows = 10,
  stripedRows = true,
  paginator = true,
  responsive = true,
  className = "w-full",
  loading,
  expandedRows,
  onRowToggle,
  rowExpansionTemplate,
  dataKey,
  headerTitle = '',
  tablaId = 'tabla'
}: TableProps<T>) {
  
  const getResponsiveClass = (responsiveBreakpoint?: string) => {
    if (!responsive || !responsiveBreakpoint) return '';
    
    const breakpointClasses = {
      'sm': 'hidden sm:table-cell',
      'md': 'hidden md:table-cell',
      'lg': 'hidden lg:table-cell',
      'xl': 'hidden xl:table-cell'
    };
    
    return breakpointClasses[responsiveBreakpoint as keyof typeof breakpointClasses] || '';
  };

  const header = (
    <div className='flex items-center justify-between'>
      <div>
        <h1 className='text-2xl font-bold text-slate-600'>{headerTitle}</h1>
      </div>
      <div>
        <IconField iconPosition="left">
          <InputIcon><CiSearch/></InputIcon>
          <InputText 
            type="search" 
            placeholder={searchPlaceholder}
            onInput={(e) => { 
              const target = e.target as HTMLInputElement; 
              setGlobalFilter(target.value); 
            }}
            className="p-4 border px-12 rounded-lg"
          />
        </IconField>
      </div>
      
    </div>
  );

  return (
    <div className={responsive ? "overflow-x-auto" : ""}>
      <DataTable
        id={tablaId}
        value={data} 
        header={header} 
        className={className + "font-poppins"}
        globalFilter={globalFilter}
        stripedRows={stripedRows} 
        paginator={paginator} 
        rows={rows} 
        paginatorClassName="mt-5" 
        emptyMessage={emptyMessage}
        responsiveLayout={responsive ? "scroll" : undefined}
        loading={loading}
        expandedRows={expandedRows}
        onRowToggle={onRowToggle}
        rowExpansionTemplate={rowExpansionTemplate}
        dataKey={dataKey}
        tableClassName='font-poppins'
      >
        {columns.map((col, index) => (
          !col.hidden && (
            col.expander ? (
              <Column key={`expander-${index}`} expander style={col.style} className={col.className} />
            ) : (
              <Column 
                key={`${String(col.field)}-${index}`}
                field={String(col.field)} 
                header={col.header} 
                sortable={col.sortable ?? true}
                body={col.body}
                style={col.style}
                className={`${col.className || ''} ${getResponsiveClass(col.responsive)}`}
              />
            )
          )
        ))}
      </DataTable>
    </div>
  );
}

// Export types for external use
export type { ColumnConfig, TableProps };
