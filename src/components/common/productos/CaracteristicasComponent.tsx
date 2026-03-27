import { motion } from "framer-motion"; // Importa Framer Motion
import { API_BASE } from "../../../utils/utils";

interface CaracteristicasComponent {
  img: string;
  caracteristicas: string;
  lineaProducto: string;
}

export default function CaracteristicasComponent({ img, caracteristicas, lineaProducto }: CaracteristicasComponent) {
  // Animación para el contenedor principal
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3, // Retraso entre cada hijo
      },
    },
  };

  // Animación para los elementos hijos
  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8, rotate: -10 }, // Inicia invisible, escalado y rotado
    visible: { opacity: 1, scale: 1, rotate: 0 }, // Aparece, escala y rota a su estado original
  };

  return (
    <div className="mt-32 pb-16 relative overflow-hidden">
      {/* Fondo animado con gradiente (Tailwind CSS) */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: false }} // Se repite cada vez que el elemento es visible
        className="absolute inset-0 bg-gradient-to-r from-amber-400/10 to-appBase-900/10 -z-10"
      />

      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: false }} // Se repite cada vez que el elemento es visible
        className="text-5xl font-bold mb-16 text-center"
      >
        Caracteristicas
      </motion.h1>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false }} // Se repite cada vez que el elemento es visible
        className="md:grid md:grid-cols-2 space-x-10 items-center flex flex-col justify-center"
      >
        {/* Imagen (versión desktop) */}
        <motion.div
          variants={itemVariants}
          className="hidden md:flex"
        >
          <img
            alt={img}
            src={`${API_BASE}${img}`}
            className={`${lineaProducto != "PACIFIC STANDARD" ? "border-orange-400" : "border-appBase-900"} 
            w-full p-4 border-r-4`}
          />
        </motion.div>

        {/* Texto */}
        <motion.div
          variants={itemVariants}
          className="mt-5 text-2xl bg-white/90 backdrop-blur-sm p-6 rounded-lg"
          dangerouslySetInnerHTML={{ __html: caracteristicas }}
        />

        {/* Imagen (versión móvil) */}
        <motion.div
          variants={itemVariants}
          className="md:hidden justify-center flex items-center mt-10"
        >
          <img
            src={`${API_BASE}${img}`}
            alt={img}
            className={`w-full h-full pt-6 border-orange-400 border-t-4 ${lineaProducto != "PACIFIC STANDARD" ? "border-orange-400" : "border-appBase-900"}`}
          />
        </motion.div>
      </motion.div>
    </div>
  );
}