import { TecnologiasType } from "../types"

// AQUÍ ENCONTRARAS LA LISTA DE LAS TECNOLOGIAS DE LAS MARCAS ACTUALES HASTA EL DIA 26/02/2025

export const tecnologiasPacific: TecnologiasType[] = [
    {
        nombre : 'PROWELD',
        descripcion : 'Soldadura con desempeño,rendimiento y calidad excepcional.'
    },
    {
        nombre : 'MIG',
        descripcion : 'Metal Inert Gas:  Variante del proceso GMAW donde se utiliza un gas inerte como gas de protección.'
    },
    {
        nombre : 'MAG',
        descripcion : 'Metal Active Welding: Variante del proceso GMAW donde se utiliza un gas activo como gas de protección.'
    },
    {
        nombre : 'GMAW',
        descripcion : 'Gas Metal Arc Welding: Proceso de soldadura al arco eléctrico donde se utiliza un alambre como metal de aporte que es alimentado de manera continua hacia el charco de soldadura.'
    },
    {
        nombre : 'SENSORES',
        descripcion : 'Algunos modelos cuentan con hasta 4 sensores de arco, el resultado de esto es una mayor velocidad de oscurecimiento.'
    },
    {
        nombre : 'BATERÍA LI-ON',
        descripcion : 'Las baterías reemplazables de iones de litio en conjunto con el aprovechamiento de la energía solar proporcionan una autonomía insuperable.'
    },
    {
        nombre : 'DISEÑO',
        descripcion : 'El diseño ergonómico, su peso de 480 gramos, la diadema de trinquete y su gran área de visión aumentarán tu productividad sin sacrificar tu comodidad.'
    },
    {
        nombre : 'CERTIFICADOS',
        descripcion : 'ANSI-Z87-1-2003; CAN / CSA Z94 . 30 (Canadá); AS / NZS / 1338.1 (Australia) '
    },
    {
        nombre : '1/X',
        descripcion : 'Refiere a la velocidad de oscurecimiento de la careta en cuestión. Los parámetros en este catálogo oscilan desde 1/5000 hasta 1/30000'
    },
]

export const tecnologiasXtoolsPro : TecnologiasType[] = [ 
    {
        simbologia : 'HS',
        nombre : 'Hot Start',
        descripcion : 'Aumento automático del suministro de corriente al electrodo durante el arranque de la soldadura. Esto facilita la apertura del arco y elimina la adherencia del electrodo al metal base.'
    },
    {
        simbologia : 'CL',
        nombre : 'Corte limpio',
        descripcion : 'En equipos inversores para corte por plasma asegura un corte limpio e ininterrumpido. La especificación de corte limpio está determinada por la capacidad de corte total del equipo.'
    },
    {
        simbologia : 'PT',
        nombre : 'Protección termica',
        descripcion : 'En caso de que el equipo sufra un sobrecalentamiento la protección térmica incorporada emitirá una alerta LED, de no ser atendida, el equipo se apagará de forma automática evitando un daño mayor.'
    },
    {
        simbologia : 'VRD',
        nombre : 'Reducción de Voltaje',
        descripcion : 'Dispositivo de seguridad que permite reducir el voltaje de circuito abierto de un equipo inversor para evitar choques eléctricos al operario.'
    },
    {
        simbologia : 'WFCO',
        nombre : 'Wire Feder Compatibility',
        descripcion : 'Compatibilidad con alimentadores tipo maletín CC-CV'
    },
    {
        simbologia : 'DCO',
        nombre : 'Dial Control',
        descripcion : 'Control de perilla físico de mayor precisión y sensibilidad'
    },
    {
        simbologia : 'HE',
        nombre : 'High Efficiency',
        descripcion : 'Su eficiencia es igual o mayor al 85%'
    },
    {
        simbologia : 'AS',
        nombre : 'Anti Stick',
        descripcion : 'Durante la aplicación, evita la adherencia del electrodo a la pieza de trabajo a tráves de un ajuste automático en la corriente de soldadura (amperaje).'
    },
    {
        simbologia : 'SYN',
        nombre : 'Sinérgica',
        descripcion : 'A través de la selección de parámetros ya establecidos el equipo inverter ajustará automáticamente amperaje y voltaje.'
    },
    {
        simbologia : 'IND',
        nombre : 'Inductancia',
        descripcion : 'La inductancia permite alisar la corriente de soldadura proporcionando una mayor estabilidad en el arco eléctrico.'
    },
    {
        simbologia : 'IGBT',
        nombre : 'Tecnología Inverter',
        descripcion : 'Tecnología electrónica avanzada que convierte corriente alterna de alta frecuencia en una corriente directa muy estable para soldar.'
    },
]

export const tecnologiasXtools : TecnologiasType[] = [ 
    {
        simbologia : 'HS',
        nombre : 'Hot Start',
        descripcion : 'Aumento automático del suministro de corriente al electrodo durante el arranque de la soldadura. Esto facilita la apertura del arco y elimina la adherencia del electrodo al metal base.'
    },
    {
        simbologia : 'CL',
        nombre : 'Corte limpio',
        descripcion : 'En equipos inversores para corte por plasma asegura un corte limpio e ininterrumpido. La especificación de corte limpio está determinada por la capacidad de corte total del equipo.'
    },
    {
        simbologia : 'PT',
        nombre : 'Protección termica',
        descripcion : 'En caso de que el equipo sufra un sobrecalentamiento la protección térmica incorporada emitirá una alerta LED, de no ser atendida, el equipo se apagará de forma automática evitando un daño mayor.'
    },
    {
        simbologia : 'VRD',
        nombre : 'Reducción de Voltaje',
        descripcion : 'Dispositivo de seguridad que permite reducir el voltaje de circuito abierto de un equipo inversor para evitar choques eléctricos al operario.'
    },
    {
        simbologia : 'WFCO',
        nombre : 'Wire Feder Compatibility',
        descripcion : 'Compatibilidad con alimentadores tipo maletín CC-CV'
    },
    {
        simbologia : 'DCO',
        nombre : 'Dial Control',
        descripcion : 'Control de perilla físico de mayor precisión y sensibilidad'
    },
    {
        simbologia : 'AL',
        nombre : 'Auto Link',
        descripcion : 'Tecnología que permite identificar de manera automática el voltaje suministrado (110 / 220 voltios) al detectar uno u otro se ajustarán los parámetros y capacidades del equipo inversor.'
    },
    {
        simbologia : 'IGBT',
        nombre : 'Tecnología Inverter',
        descripcion : 'Tecnología electrónica avanzada que convierte corriente alterna de alta frecuencia en una corriente directa muy estable para soldar.'
    },
    {
        simbologia : 'PMIG',
        nombre : 'MIG Pulsado',
        descripcion : 'Método de transferencia sin contacto entre el alambre y el baño de fusión de la soldadura que utiliza una corriente eléctrica pulsada. Este método reduce la entrada de calor en el metal base mejorando la calidad de la soldadura.'
    },
    {
        simbologia : 'LTIG',
        nombre : 'Lift TIG',
        descripcion : 'Método de arranque en la soldadura TIG, donde se toca ligeramente la superficie del metal con la punta del electrodo de tungsteno; luego, se levanta ligeramente la antorcha para crear un arco eléctrico. Esto evita la necesidad de equipamiento de alta frecuencia y ofrece estabilidad, reducción de salpicaduras y facilidad de uso.'
    },
    {
        simbologia : 'AF',
        nombre : 'Arc Force',
        descripcion : 'Controla la estabilidad del arco eléctrico durante el proceso de soldadura. El Arc Force ajusta automáticamente la corriente de soldadura en función de la longitud del arco y las condiciones de trabajo. Cuando se produce un alargamiento excesivo del arco, lo que podría resultar en una disminución de la estabilidad o en la extinción del arco.'
    },
    {
        simbologia : 'SYN',
        nombre : 'Sinérgica',
        descripcion : 'A través de la selección de parámetros ya establecidos el equipo inverter ajustará automáticamente amperaje y voltaje.'
    },
    {
        simbologia : 'IND',
        nombre : 'Inductancia',
        descripcion : 'La inductancia permite alisar la corriente de soldadura proporcionando una mayor estabilidad en el arco eléctrico.'
    },
    {
        simbologia : 'HE',
        nombre : 'High Efficiency',
        descripcion : 'Su eficiencia es igual o mayor al 85%'
    },
    {
        simbologia : 'AS',
        nombre : 'Anti Stick',
        descripcion : 'Durante la aplicación, evita la adherencia del electrodo a la pieza de trabajo a tráves de un ajuste automático en la corriente de soldadura (amperaje).'
    },
]