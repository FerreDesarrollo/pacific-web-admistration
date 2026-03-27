import { ProgressSpinner } from 'primereact/progressspinner';
import { motion } from 'framer-motion';

export default function ComponenteCarga() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center min-h-[200px] w-full gap-4"
    >
      <motion.div
        animate={{ 
          scale: [1, 1.1, 1],
          rotate: [0, 360]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <ProgressSpinner 
          style={{
            width: '60px', 
            height: '60px',
          } as React.CSSProperties}
          strokeWidth="4"
          fill="var(--surface-ground)"
          animationDuration=".5s"
        />
      </motion.div>
      
      <motion.p
        animate={{ 
          opacity: [0.5, 1, 0.5] 
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="text-gray-600 text-lg font-light"
      >
        Cargando...
      </motion.p>
    </motion.div>
  )
}
