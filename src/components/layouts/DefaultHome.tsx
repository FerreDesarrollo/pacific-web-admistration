import { motion } from "framer-motion";

export default function DefaultHome() {
  return (
    <motion.section
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 50 }}
      transition={{ duration: 0.5 }}
      className="p-6 bg-white rounded-lg shadow-md font-poppins text-base h-auto mt-32 md:mt-0"
    >
      <div className="p-6">
        <motion.h1
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, type: "spring", stiffness: 300 }}
          className="text-2xl font-bold mb-4"
        >
          Bienvenido, colabolador
        </motion.h1>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-base"
        >
          Aquí puedes gestionar la pagia web de pacific standard.
        </motion.div>
      </div>
    </motion.section>
  );
}