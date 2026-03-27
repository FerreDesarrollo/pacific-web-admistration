import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ConsumiblesType, ProductosGetType, VentajasProductoType } from "../../../types";
import CaracteristicasComponent from "../../common/productos/CaracteristicasComponent";
import VentajasComponent from "../../common/productos/VentajasComponent";
import TecnologiasComponent from "../../common/productos/TecnologiasComponent";
import EncabezadoComponent from "../../common/productos/EncabezadoComponent";
import ModalLoading from "../../common/ModalLoading";
import { getByIdProducto } from "../../../api/productos";
import { getConsumibleByProducto } from "../../../api/consumibles";
import ConsumiblesComponent from "../../common/productos/ConsumiblesComponent";
import { MdOutlineKeyboardReturn } from "react-icons/md";
import Error404 from "../../common/Error404";
import PreguntasFrecuentesProductosComponent from "../../common/productos/PreguntasFrecuentesProductosComponent";

const validateField = (value: string | undefined) => value && value.trim() !== "" && value.toUpperCase() !== "NA";

export default function ShowProductosVista() {
    const { id } = useParams<{ id: string }>();
    const [data, setData] = useState<ProductosGetType | null>(null);
    const [consumiblesData,setConsumiblesData] = useState<ConsumiblesType[]>([])
    const [loading, setLoading] = useState<boolean>(true);
    const navigate = useNavigate();

    const [ventajasFormato,setVentajasFormato] = useState<VentajasProductoType[]>([] as VentajasProductoType[])

    useEffect(() => {
        const fetchData = async () => {
            if (!id) return;
            try {
                setLoading(true);
                const response = await getByIdProducto(Number(id));
                if (Array.isArray(response) && response.length > 0) {
                    const productData: ProductosGetType = response[0];
                    setData(productData);

                    // Extraer consumibles relacionados
                    const responseConsumibles = await getConsumibleByProducto(productData.codigo_interno);
                    setConsumiblesData(responseConsumibles.body) 


                    // Formatear características si existen
                    const formattedCaracteristicas = validateField(productData.caracteristicas)
                        ? productData.caracteristicas.split("•").filter(item => item.trim() !== "").map(item => {
                            const [title, ...rest] = item.split(":");
                            return `<ul class="text-2xl">
                                        <li class="transition-transform duration-300 hover:scale-105">
                                            <strong>${title.trim()}:</strong> ${rest.join(":").trim()}
                                        </li>
                                    </ul>`;
                        }).join("<br/><br/>")
                        : "";

                    // Formatear ventajas si existen
                    const formattedVentajas = () => {
                        var ventajasArray= [{title : '' , text : ''}]
                        productData.ventajas.split("•") .filter(item => item.trim()).map(item => {
                            const [title,...rest] = item.split(":")
                            ventajasArray.push({title: title.trim() ,text: rest.join(":").trim()})
                        })
                        setVentajasFormato(ventajasArray)
                    }

                    formattedVentajas()
                    setData(prev => prev ? { ...prev, caracteristicas: formattedCaracteristicas } : null);
                }
            } catch (error) {
                console.error("Error interno: ", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [id]);

    return (
        <section>
            <ModalLoading isLoading={loading} />
            <div className="md:p-0 p-6 text-xl">                  
                {data ? (
                    <div id="mainContainer" className="max-w-screen-xl mx-auto font-poppins bg-white mt-32">
                        <div className="flex items-center space-x-10 pt-10">
                            <div className="flex space-x-3 text-2xl border border-black w-fit items-center p-5 
                                hover:border-appBase-900 transition-all duration-300 ease-in-out hover:text-appBase-900
                                select-none cursor-pointer "
                                onClick={() => { navigate("/") }}>
                                <MdOutlineKeyboardReturn/>
                                <h1>Regresar</h1>
                            </div>
                            <div className="text-2xl font-medium">Vista previa del producto</div>
                        </div>
                        <EncabezadoComponent data={data} lineaProducto={data.linea} img={data.imagenPortada} img2={data.imagenPortada2} img3={data.imagenCaracteristicas}/>
                        {validateField(data.caracteristicas) && <CaracteristicasComponent img={data.imagenCaracteristicas} caracteristicas={data.caracteristicas} lineaProducto={data.linea} />}
                        {validateField(data.tecnologias) && <TecnologiasComponent lineaProducto={data.linea} tecnologias={data.tecnologias.split(";")} />}
                        { <VentajasComponent ventajas={ventajasFormato}/>}
                        {consumiblesData.length > 0 && <ConsumiblesComponent data={consumiblesData} />}
                        { <PreguntasFrecuentesProductosComponent acessorios={data.accesorios_incluidos} aplicaciones={data.aplicaciones_recomendadas}/>}
                    </div>
                ) : (
                    !loading && <Error404/>
                )}
            </div>
        </section>
    );
}
