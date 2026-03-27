import { useEffect, useState } from "react";
import { PublicacionType } from "../../../types";
import { deletePublicacion, getAllPublicaciones} from "../../../api/publicaciones";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { BiShow } from "react-icons/bi";
import { useNavigate } from "react-router-dom";
import ModalEdit from "./ModalEdit"; // Importar el componente ModalEdit
import Swal from "sweetalert2";
import { deleteImage } from "../../../api/imagesPublicaciones";
import { API_BASE, successAlert } from "../../../utils/utils";
import { Paginator } from 'primereact/paginator'; // Añade este import
import ModalLoadingTables from "../../common/ModalLoadingTables";

export default function ShowPublicaciones() {
  const [data, setData] = useState<PublicacionType[]>([]);
  const [selectedPublicacion, setSelectedPublicacion] = useState<PublicacionType | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();
  const [isLoading,setIsLoading] = useState(false)
  const [currentPage, setCurrentPage] = useState(0);
  const [itemsPerPage] = useState(6);

  useEffect(() => {
    const getAllData = async () => {
      try {
        setIsLoading(true)
        const response = await getAllPublicaciones();
        if (response.body) setData(response.body);
        else throw new Error("La respuesta de la API no tiene la estructura esperada");
      } catch (error) {
        console.error("Error", error);
      }finally{
        setIsLoading(false)
      }
    };
    getAllData()
  }, []);

  const handleEditClick = (publicacion: PublicacionType) => {
    setSelectedPublicacion(publicacion);
    setIsModalOpen(true);
  };

  const handleUpdate = (updatedPublicacion: PublicacionType) => {
    setData((prevData) =>
      prevData.map((pub) =>
        pub.id === updatedPublicacion.id ? updatedPublicacion : pub
      )
    );
    setIsModalOpen(false);
  };

  const consultDelete = async (publicacion : PublicacionType) => {
    try {
      const responseDeleteImage = await deleteImage(publicacion.image,"images/publicaciones") //en string es el endpoint
      //console.log("Respuesta:  "+ responseDeleteImage)
      if(!responseDeleteImage.error){
        const response = await deletePublicacion(publicacion.id)
        if(response.error == false){
          successAlert("Publicación eliminada correctamente")
          setData(data.filter(item => item.id !== publicacion.id))
        }
      }
      //console.log("respuesta:  " + response)
    } catch (error) {
      console.error("error " + error)
    }
  }
  
  const handleDelete = (publicacion : PublicacionType) => {
    Swal.fire({
      title: "Estas seguro?",
      text: "Esta acción es irreversible!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      cancelButtonText : "Cancelar",
      confirmButtonText: "Si, deseo borrarlo"
    }).then((result) => {
      if (result.isConfirmed) {
        consultDelete(publicacion) 
      }
    });
  }

  // Función para manejar el cambio de página
  const onPageChange = (event: { first: number, rows: number, page: number }) => {
    setCurrentPage(event.page);
  };

  // Calcular los índices de los items a mostrar
  const indexOfLastItem = (currentPage + 1) * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = data.slice(indexOfFirstItem, indexOfLastItem);

  return (
    <section className="p-6 bg-white rounded-lg shadow-md font-poppins h-auto mt-32 md:mt-0">
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-4 p-3">Publicaciones</h1>
        <ModalLoadingTables isLoading = {isLoading}/>
        <div className="p-4 h-auto w-full grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {data.length > 0 ? 
            currentItems.map((publicacion, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg shadow-appBase-black mb-10 w-full">
              {publicacion.image && (
                <img
                  src={`${API_BASE}${publicacion.image}`}
                  alt={publicacion.title}
                  className="publicacion-image mt-4 rounded-lg object-cover h-[175px] w-full rounded-b-none"
                />
              )}
              <div className="p-4">
                <h2 className="text-xl mb-3 font-semibold">{publicacion.title}</h2>
                <p className="text-black/85">{new Date(publicacion.date).toLocaleDateString()}</p>
                <div className="flex space-x-5">
                  <div className="hidden md:flex flex-1"></div>
                  <div className="flex space-x-5 mt-5">
                    <div
                      className="bg-appBase-200 rounded-full py-4 px-6 hover:scale-110 hover:bg-appBase-300 transition-all duration-300 ease-in-out cursor-pointer"
                      onClick={() => navigate(`/publicacion/${publicacion.id}`)}
                    >
                      <BiShow className="text-appBase-950" />
                    </div>
                    <div
                      className="bg-appBase-200 rounded-full py-4 px-6 hover:scale-110 hover:bg-appBase-300 transition-all duration-300 ease-in-out cursor-pointer"
                      onClick={() => handleEditClick(publicacion)}
                    >
                      <FaEdit className="text-appBase-950" />
                    </div>
                    <div className="bg-red-300 rounded-full py-4 px-6 hover:scale-110 hover:bg-red-400 transition-all duration-300 
                      ease-in-out cursor-pointer"
                      onClick={() => handleDelete(publicacion)}>
                      <MdDelete className="text-black" />
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )) : !isLoading && <div>No hay publicaciones agregue una para verla aquí</div>
          }
        </div>

        {/* Añade el paginador */}
        {data.length > 0 && (
          <div className="flex justify-center mt-4">
            <Paginator
              first={currentPage * itemsPerPage}
              rows={itemsPerPage}
              totalRecords={data.length}
              rowsPerPageOptions={[6, 12, 24]}
              onPageChange={onPageChange}
              template="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink"
            />
          </div>
        )}
      </div>

      {isModalOpen && selectedPublicacion && (
        <ModalEdit
          isVisible = {isModalOpen}
          publicacion={selectedPublicacion}
          onClose={() => setIsModalOpen(false)}
          onUpdate={handleUpdate}
        />
      )}
    </section>
  );
}