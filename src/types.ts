import { EstadoType } from "./services/estados";
import { PaisType } from "./services/paises";

export interface UserType {
    id? : number,
    name : string,
    username : string,
    password ?: string
}

export interface VentajasProductoType{
    title : string
    text : string
}

export interface Auth {
    username : string,
    password : string
}

export interface PublicacionType{
    id? : number;
    date: Date,
    title: string,
    description: string,
    image: string | null,
}

export interface PublicacionMinimalType{
    id : number;
    date: Date,
    title: string,
    image: String,
}

export  interface DistribuidoresType{
    id? : number,
    distribuidor : string,
    telefono : string,
    liga_mapa : string,
    direccion : string,
    estado : EstadoType,
    pais : PaisType,
}

export  interface CentrosServicioType{
    id? : number,
    nombre : string,
    telefono : string,
    liga_mapa : string
    direccion : string
    estado : EstadoType
    pais : PaisType
}

export interface MarcasType{
    id?: number,
    name : string,
    image : string,
    description : string
    categorias : string[]
    categorias_consumibles : string[]
}

export interface TecnologiasType{
    simbologia? : string
    nombre : string
    descripcion : string
}

export interface ProductosType {
    id?: number;
    linea: string;
    categoria: string;
    codigo_interno: string;
    nombre: string;
    introduccion: string;
    descripcion: string;
    caracteristicas: string;
    ventajas: string;
    tecnologias: string[];
    imagenPortada: string;
    imagenPortada2 ?: string;
    imagenCaracteristicas: string;
    aplicaciones_recomendadas?: string;
    accesorios_incluidos?: string;
  }
export interface ProductosGetType{
    id? : number
    linea : string
    categoria : string
    codigo_interno : string
    nombre : string
    introduccion : string
    descripcion : string
    caracteristicas : string
    ventajas : string
    tecnologias : string
    imagenPortada : string
    imagenPortada2 : string
    imagenCaracteristicas : string
    fecha_creacion : Date
    aplicaciones_recomendadas?: string;
    accesorios_incluidos?: string;
}

export interface ConsumiblesType {
    id? : number,
    codigo_interno : string
    codigo_producto : string, 
    nombre : string
    linea : string
    categoria? : string;
    modelo : string
    imagen : string
}

export interface FichasTecnicasReponseType {
    data : FichasTecnicasType
    message : string
}

export interface FichasTecnicasTypeUpload {
    id? : number,
    ficha_tecnica : File,
    codigo_producto : string,
    portada : File
}

export interface FichasTecnicasType {
    id : number,
    codigo_producto : string,
    url_archivo : string,
    url_portada : string
}

export interface ArchivosType { 
    id : number,
    codigo_producto ?: string,
    nombre_producto: string,
    url_archivo : string,
    url_portada : string,
    fecha : Date
}

export interface GraficaDataType {
    dia?: string;
    semana?: string;
    cantidad: number;
}

export interface GraficaPastelDataType {
    categoria: string;
    total_cantidad: number;
}

export interface ProductosTopCotizaciones{
    imagenPortada : string,
    nombre : string,
    total_cantidad: number
}

export interface CotizacionType {
    numero_cotizacion: string;
    solicitante: string;
    estado: string;
    fecha: string;
    total_productos: number | null;
}

export interface BannerResponse {
    id: number;
    imagen: string;
    orden: number;
    activo: number;
    fecha_creacion: string;
}

export interface CertificadosCalidad{
    id : number,
    numero_lote : string,
    certificado : string,
    url_archivo ?: string,
    fecha : string
}


export interface GarantiasResponse {
    id : number;
    solicitante : string;
    telefono : string;
    email : string;
    equipo : string;
    no_serie : string;
    fecha_compra : string;
    lugar_compra : string;
}