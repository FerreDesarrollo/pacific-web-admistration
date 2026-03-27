import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ModalLoading from "../../common/ModalLoading";
import { getByIdPublicaciones } from "../../../api/publicaciones";
import { PublicacionType } from "../../../types";
import Header from "../../common/Header";
import { MdOutlineKeyboardReturn } from "react-icons/md";
import Error404 from "../../common/Error404";
import { API_BASE } from "../../../utils/utils";

function decodeHTMLEntities(html: string) {
    const textarea = document.createElement('textarea');
    textarea.innerHTML = html;
    return textarea.value;
}

export default function ShowPreview() {
    const { idPublicacion } = useParams<{ idPublicacion: string }>();
    const [isVisibleModal, setIsVisibleModal] = useState(false);
    const [data, setData] = useState<PublicacionType | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        const getData = async () => {
            try {
                setIsVisibleModal(true);
                const response = await getByIdPublicaciones(idPublicacion ? parseInt(idPublicacion) : 0);              
                if (Array.isArray(response) && response.length > 0) {
                    setData(response[0]);
                } else {
                    console.error("La respuesta de la API no es un array o está vacía");
                }
            } catch (error) {
                console.error("error : " + error);
            } finally {
                setIsVisibleModal(false);
            }
        };
        getData();
    }, [idPublicacion]);

    const processContent = (content: string) => {
        return content.replace(/<div class="ql-code-block-container".*?>|<div class="ql-code-block".*?>/g, '')
                     .replace(/<\/div>/g, '')
                     .trim();
    };

    return (
        <section className="font-poppins">
            <Header />
            {data ? (
                <div className="mt-32 p-6 max-w-screen-lg mx-auto flex flex-col mb-32">
                    <div className="flex items-center space-x-10">
                        <div className="flex space-x-3 text-2xl border border-black w-fit items-center p-5 
                            hover:border-appBase-900 transition-all duration-300 ease-in-out hover:text-appBase-900
                            select-none cursor-pointer "
                            onClick={()=>{navigate("/")}}>
                            <MdOutlineKeyboardReturn/>
                            <h1>Regresar</h1>
                            
                        </div>
                        <div className="text-2xl font-medium">Vista previa de la publicación</div>
                    </div>

                        <div className="mt-16 w-full">
                            <h2 className="text-lg font-medium">{new Date(data.date).toLocaleDateString()}</h2>
                            <h1 className="text-4xl font-bold">{data.title}</h1>
                            <img src={`${API_BASE}${data.image}`} alt={data.title} className="mt-5 mb-12 h-[550px] object-cover rounded-xl drop-shadow w-full"/>
                            <div 
                                dangerouslySetInnerHTML={{ 
                                    __html: decodeHTMLEntities(processContent(data.description)) 
                                }} 
                                className="text-lg text-justify bg-transparent prose prose-lg max-w-none space-y-5
                                    [&>h1]:text-3xl  [&>h1]:font-bold [&>h1]:my-4
                                    [&>h2]:text-2xl [&>h2]:font-semibold [&>h2]:my-4
                                    [&>h3]:text-xl [&>h3]:font-semibold [&>h3]:my-3
                                    [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:space-y-2
                                    [&>li]:mb-2
                                    [&>p]:mb-4 [&>p]:leading-relaxed
                                    [&>*]:font-[poppins]
                                    [&_strong]:font-semibold
                                    [&_em]:italic
                                    [&_br]:block [&_br]:content-['']"
                            />
                        </div>
                </div>
            ) : (
                !isVisibleModal && <Error404/>
            )}
            <ModalLoading isLoading={isVisibleModal} />
        </section>
    );
}