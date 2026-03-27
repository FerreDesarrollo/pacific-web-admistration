import { motion } from "framer-motion"; // Importa Framer Motion
import { ProductosGetType } from "../../../types";
import { API_BASE } from "../../../utils/utils";
import { Image } from 'primereact/image';
import { useState } from "react";
import defaultImage from "../../../../public/defaultImage.png"

interface EncabezadoComponentProps {
  data: ProductosGetType;
  lineaProducto: string;
  img: string;
  img2: string;
  img3: string;
}

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

export default function EncabezadoComponent({ data, lineaProducto, img , img2, img3 }: EncabezadoComponentProps) {
  const [activeImage,setActiveImage] = useState(API_BASE+img)
  const images = [
    {
      id : 1,
      src : API_BASE + img,
    },
    {
      id : 2,
      src : img2 ? API_BASE + img2 : defaultImage,
    },
    {
      id : 3,
      src : API_BASE + img3,
    }
  ]
   
  return (
    <div className="grid gap-7 grid-cols-1 md:grid-cols-2 pb-16 md:min-h-screen">
      {/* Contenido de texto con animación de slide desde la izquierda */}
      <motion.div
        initial={{ opacity: 0, x: -50 }} // Inicia fuera de la pantalla (izquierda)
        whileInView={{ opacity: 1, x: 0 }} // Animación cuando entra en la vista
        transition={{ duration: 1.2, ease: "easeOut" }} // Duración y tipo de animación
        viewport={{ once: true }} // La animación solo se ejecuta una vez
        className="text-justify"
      >
        <h1 className="text-6xl mt-10 mb-10 font-bold text-start">{data.nombre}</h1>
        <div className={`font-medium flex space-x-10 ${lineaProducto !== 'PACIFIC STANDARD' ? 'text-orange-500' : 'text-appBase-900'}`}>
          <h1>{data.codigo_interno}</h1>
          <p className="text-black">|</p>
          <h2>{data.linea}</h2>
          <p className="text-black">|</p>
          <h2>{data.categoria}</h2>
        </div>
        <div className="mt-10 text-xl">{data.introduccion}</div>
        <div className="mt-5 text-lg">{data.descripcion}</div>
      </motion.div>

      {/* Imagen con animación de slide desde la derecha */}
      <motion.div
        initial={{ opacity: 0, x: 50 }} // Inicia fuera de la pantalla (derecha)
        whileInView={{ opacity: 1, x: 0 }} // Animación cuando entra en la vista
        transition={{ duration: 0.8, ease: "easeOut" }} // Duración y tipo de animación
        viewport={{ once: true }} // La animación solo se ejecuta una vez
        className={`flex justify-center items-center rounded-lg`}
      >
        <div className="w-full">
          
            <motion.div initial="hidden" animate='visible' variants={fadeIn} transition={{ duration: 1 }}>
              <Image preview src={activeImage} alt={img} 
              className={`w-[90%] md:mt-10 mt-32 transition-transform duration-300 hover:scale-105 rounded-md hover:opacity-95 mb-12`} />
            </motion.div>
            
           
           <div className="flex justify-around mb-16">
            {images.map(item => (
              <img src={item.src} alt="" 
                className={`max-w-[120px] object-cover hover:border p-4 rounded-2xl cursor-pointer ${activeImage == item.src ? 'border' : ''}
                  ${lineaProducto !== 'PACIFIC STANDARD' ? 'border-orange-500' : 'border-appBase-800'}`}
                onClick={() => setActiveImage(item.src)}/>
                ))}
           </div>

        </div>


      </motion.div>
    </div>
  );
}