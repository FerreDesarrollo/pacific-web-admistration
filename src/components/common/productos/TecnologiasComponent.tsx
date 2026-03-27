import { motion } from "framer-motion"; // Importa Framer Motion
import { GlosarioPacific, GlosarioXtoolsPro } from "../Glosarios";

interface TecnologiasComponentProps {
  tecnologias: String[];
  lineaProducto: string;
}

export default function TecnologiasComponent({ tecnologias, lineaProducto }: TecnologiasComponentProps) {
  // Animación de cascada para cada elemento
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2, // Retraso entre cada hijo
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 }, // Inicia invisible y ligeramente abajo
    visible: { opacity: 1, y: 0 }, // Aparece y sube
  };

  return (
    <div className="mb-32 mt-28 border-t-2 pt-16 border-appBase-black">
      <h1 className="text-4xl font-bold">Tecnologías</h1>
      {lineaProducto === "XTOOLS" || lineaProducto === "XTOOLS PRO" ? (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-16"
        >
          {tecnologias.map((item, index) => (
            <motion.div key={index} variants={itemVariants}>
              <GlosarioXtoolsPro dataName={item} marca={lineaProducto} />
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 gap-5 mt-16"
        >
          {tecnologias.map((item, index) => (
            <motion.div key={index} variants={itemVariants}>
              <GlosarioPacific dataName={item} />
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}