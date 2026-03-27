import { motion } from 'framer-motion';
import { Panel } from 'primereact/panel';

interface PreguntasFrecuentesProductosComponentProps {
    acessorios : string | undefined
    aplicaciones : string | undefined
}
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.8, rotate: -10 }, 
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotate: 0,
    transition: {
      type: "spring",
      stiffness: 100, 
      damping: 10, 
      bounce: 0.5, 
      duration : 1,
    
    },
  },
};
export default function PreguntasFrecuentesProductosComponent({acessorios, aplicaciones} : PreguntasFrecuentesProductosComponentProps) {
  return (
    <div className='mb-52 mt-52 text-center max-w-screen-md mx-auto'>
        <h1 className='text-4xl font-bold mb-12'>Preguntas frecuentes</h1>
        <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}>
          <motion.div variants={itemVariants}>
              <Panel header={'¿Qué accesorios incluye?'} toggleable collapsed className='mb-8'>
                <p className="m-3">
                  {acessorios ? acessorios : 'Este producto no incluye accesorios'}
                </p>
              </Panel>
          </motion.div>
          <motion.div variants={itemVariants}>
            <Panel header={'¿Como puedo utilizar mi producto?'} toggleable collapsed>
                  <p className="m-3">
                    {aplicaciones ? aplicaciones : 'NA'}
                  </p>
            </Panel>
          </motion.div>

        </motion.div>

    </div>
  )
}
