import React, { useState } from 'react';
import logo from '../../../public/logo.png';
import {
    AiFillPicture,
} from "react-icons/ai";
import {
    FaCaretDown,
    FaTruck,
    FaHome,
    FaShoppingBasket,
    FaUser,
    FaRegImages,
    FaShieldAlt
    
} from "react-icons/fa";
import {
    FaStore,
    FaFileSignature
    
} from "react-icons/fa6";
import { BsFilePost } from "react-icons/bs";
import { RiCustomerService2Fill } from "react-icons/ri";
import { motion } from 'framer-motion';
import { Sidebar } from 'primereact/sidebar';

import AddPublicaciones from '../layouts/publicaciones/AddPublicaciones';
import ShowPublicaciones from '../layouts/publicaciones/ShowPublicaciones';
import DefaultHome from '../layouts/DefaultHome';
import ShowDistribuidores from '../layouts/distribuidores/ShowDistribuidores';
import AddDistribuidores from '../layouts/distribuidores/AddDistribuidores';
import ShowMarcas from '../layouts/marcas/ShowMarcas';
import AddMarcas from '../layouts/marcas/AddMarcas';
import ShowCentrosServicios from '../layouts/centros_servicios/ShowCentrosServicios';
import AddCentrosServicios from '../layouts/centros_servicios/AddCentrosServicios';
import AddProduct from '../layouts/productos/AddProduct';
import ShowProductos from '../layouts/productos/ShowProductos';
import AddConsumibles from '../layouts/consumibles/AddConsumibles';
import ShowConsumibles from '../layouts/consumibles/ShowConsumibles';
import CrudFichasTecnicas from '../layouts/archivos/fichas_tecnicas/CrudFichasTecnicas';
import CrudTutoriales from '../layouts/archivos/tutoriales/CrudTutoriales';
import CrudCatalogo from '../layouts/archivos/catalogo/CrudCatalogo';
import ResumenComponent from '../layouts/resumen/ResumenComponent';
import CrudUsuarios from '../layouts/usuarios/CrudUsuarios';
import ShowBanners from '../layouts/banners/ShowBanners';
import ShowGarantias from '../layouts/garantias/ShowGarantias';
import CrudCertificadosCalidad from '../layouts/archivos/certificados_calidad/CrudCertificadosCalidad';

type Option = {
    id: number;
    name: string;
    icon: any;
    subOptions: SubOption[];
    component?: React.ReactNode;
};

type SubOption = {
    name: string;
    component: React.ReactNode;
};

const options: Option[] = [
    {
        id: 0,
        name: 'INICIO',
        icon: <FaHome />,
        subOptions: [],
        component: <ResumenComponent />
    },
    {
        id: 1,
        name: 'PRODUCTOS',
        icon: <FaShoppingBasket />,
        subOptions: [
            { name: 'Ver', component: <ShowProductos /> },
            { name: 'Agregar', component: <AddProduct /> }
        ],
    },
    {
        id: 2,
        name: 'CONSUMIBLES',
        icon: <FaStore />,
        subOptions: [
            { name: 'Ver', component: <ShowConsumibles /> },
            { name: 'Agregar', component: <AddConsumibles /> }
        ],
    },
    {
        id: 3,
        name: 'PUBLICACIONES',
        icon: <BsFilePost />,
        subOptions: [
            { name: 'Ver', component: <ShowPublicaciones /> },
            { name: 'Agregar', component: <AddPublicaciones /> }
        ],
    },
    {
        id: 4,
        name: 'DISTRIBUIDORES',
        icon: <FaTruck />,
        subOptions: [
            { name: 'Administrar', component: <ShowDistribuidores /> },
            { name: 'Agregar', component: <AddDistribuidores /> }
        ],
    },
    {
        id: 5,
        name: 'CENTROS DE SERVICIO',
        icon: <RiCustomerService2Fill />,
        subOptions: [
            { name: 'Administrar', component: <ShowCentrosServicios /> },
            { name: 'Agregar', component: <AddCentrosServicios /> }
        ],
    },
    {
        id: 6,
        name: 'MARCAS',
        icon: <AiFillPicture />,
        subOptions: [
            { name: 'Ver', component: <ShowMarcas /> },
            { name: 'Agregar', component: <AddMarcas /> }
        ],
    },
    {
        id: 7,
        name: 'ARCHIVOS',
        icon: <FaFileSignature />,
        subOptions: [
            { name: 'Fichas tecnicas', component: <CrudFichasTecnicas /> },
            { name: 'Certificados calidad', component: <CrudCertificadosCalidad /> },
            { name: 'Catalogo', component: <CrudCatalogo /> },
            { name: 'Tutoriales', component: <CrudTutoriales /> },
        ],
    },
    {
        id: 8,
        name: 'BANNERS',
        icon: <FaRegImages />,
        subOptions: [],
        component : <ShowBanners/>
    },
    {
        id: 9,
        name: 'USUARIOS',
        icon: <FaUser />,
        subOptions: [],
        component : <CrudUsuarios/>
    },
    {
        id : 10,
        name : 'GARANTIAS',
        icon : <FaShieldAlt  />,
        subOptions: [],
        component : <ShowGarantias/>
    }
];

interface NavBarProps {
    isNavOpen: boolean;
    toggleNav: () => void;
    isCollapsed?: boolean;
    
}

export default function NavBar({ isNavOpen, toggleNav, isCollapsed }: NavBarProps) {
    const [selectedOption, setSelectedOption] = useState<number | null>(null);
    const [selectedSubOption, setSelectedSubOption] = useState<React.ReactNode | null>(null);
    const [activeOption, setActiveOption] = useState<number | null>(null);
    const [activeSubOption, setActiveSubOption] = useState<string | null>(null);
    const [hoveredOption, setHoveredOption] = useState<number | null>(null);
    let hoverTimeout: 0 | ReturnType<typeof setTimeout> = 0;

    const handleMouseEnter = (id: number) => {
        clearTimeout(hoverTimeout);
        setHoveredOption(id);
    };

    const handleMouseLeave = () => {
        hoverTimeout = setTimeout(() => {
            setHoveredOption(null);
        }, 300);
    };

    const handleOptionClick = (id: number) => {
        const option = options.find(opt => opt.id === id);
        if (option && option.component) {
            setSelectedSubOption(option.component);
        }
        setSelectedOption(selectedOption === id ? null : id);
        setActiveOption(id);
        setActiveSubOption(null);
    };

    const handleSubOptionClick = (subComponent: React.ReactNode, subName: string, optionId: number) => {
        setSelectedSubOption(subComponent);
        setActiveSubOption(subName);
        setActiveOption(optionId);
    };

    const sidebarContent = (
        <div className='w-full h-full overflow-visible font-poppins'>
            <div className={`flex flex-col text-base space-y-6 select-none pb-32 ${isCollapsed && !isNavOpen && 'justify-self-center'}`}>
                {options.map((item) => (
                    <div
                        key={item.id}
                        className="relative w-full"
                        onMouseEnter={() => handleMouseEnter(item.id)}
                        onMouseLeave={handleMouseLeave}
                    >
                        <div
                            className={`w-full flex items-center space-x-3 p-2 rounded-md cursor-pointer transition-all duration-300 ease-in-out ${
                                activeOption === item.id ? 'text-appBase-800 font-bold bg-gray-50' : 'hover:text-appBase-800 text-slate-700 hover:bg-gray-50'
                            }`}
                            onClick={() => handleOptionClick(item.id)}
                        >
                            <span className={`flex-shrink-0 transition-all duration-300  ${isCollapsed ? 'text-2xl' : 'text-sm'}`}>
                                {item.icon}
                            </span>

                            {(!isCollapsed || isNavOpen) && (
                                <>
                                    <h1 className="flex-1 text-base">{item.name}</h1>
                                    {item.subOptions.length > 0 && (
                                        <FaCaretDown className={`flex-shrink-0 ${selectedOption === item.id ? 'rotate-180' : ''}`} />
                                    )}
                                </>
                            )}
                        </div>

                        {/* Submenú para modo colapsado */}
                        {isCollapsed && !isNavOpen && hoveredOption === item.id && (
                            <div
                                className="fixed left-[80px] ml-1 bg-white shadow-xl rounded-md w-48 z-[9999] border border-gray-200"
                                style={{
                                    top: '0',
                                    transform: 'translateY(var(--submenu-offset))',
                                }}
                                ref={(el) => {
                                    if (el) {
                                        const parentTop = el.closest('[class*="relative"]')?.getBoundingClientRect().top ?? 0;
                                        el.style.setProperty('--submenu-offset', `${parentTop}px`);
                                    }
                                }}
                            >
                                <div className="py-1">
                                    <h3
                                        className="px-3 py-2 text-sm font-semibold text-gray-700 border-b border-gray-100 cursor-pointer hover:bg-gray-50"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            if (item.component) {
                                                handleOptionClick(item.id);
                                            }
                                        }}
                                    >
                                        {item.name}
                                    </h3>
                                    {item.subOptions.map((subOption, index) => (
                                        <div
                                            key={index}
                                            className={`px-3 py-2 text-sm cursor-pointer hover:bg-gray-50 transition-colors duration-150 ${
                                                activeOption === item.id && activeSubOption === subOption.name
                                                    ? 'text-appBase-800 font-medium bg-appBase-50'
                                                    : 'text-gray-600'
                                            }`}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleSubOptionClick(subOption.component, subOption.name, item.id);
                                            }}
                                        >
                                            {subOption.name}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Submenú regular */}
                        {(!isCollapsed || isNavOpen) && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={selectedOption === item.id ? { opacity: 1, height: 'auto' } : { opacity: 0, height: 0 }}
                                transition={{ duration: 0.4 }}
                                className="ml-2 overflow-hidden"
                            >
                                {selectedOption === item.id && item.subOptions.map((subOption, index) => (
                                    <div
                                        key={index}
                                        className={`cursor-pointer transition-all duration-300 ease-in-out ${
                                            activeSubOption === subOption.name ? 'text-appBase-800 font-bold' : 'hover:text-appBase-800'
                                        }`}
                                        onClick={() => handleSubOptionClick(subOption.component, subOption.name, item.id)}
                                    >
                                        <p className='p-3 text-base border-b hover:border-appBase-800'>{subOption.name}</p>
                                    </div>
                                ))}
                            </motion.div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );

    const customHeader = (
        <div className="flex items-center p-4">
            <img src={logo} alt="logo" className='w-full transition-opacity duration-300 hover:opacity-75' />
        </div>
    );

    return (
        <div className="flex">
            <Sidebar
                visible={true}
                position="left"
                showCloseIcon={false}
                modal={false}
                className={`hidden md:block transition-all duration-300 ${isCollapsed ? 'w-[80px]' : 'w-[270px]'}`}
                header={!isCollapsed && customHeader}
            >
                {sidebarContent}
            </Sidebar>

            <Sidebar
                visible={isNavOpen}
                position="left"
                onHide={() => toggleNav()}
                className="md:hidden w-[270px]"
                header={customHeader}
            >
                {sidebarContent}
            </Sidebar>

            {/* Área de contenido */}
            <div className={`transition-all duration-300 md:pt-28 p-6 flex-1 min-h-screen bg-gradient-to-tr from-appBase-50 to bg-neutral-100 w-full ${isCollapsed ? 'md:ml-[80px]' : 'md:ml-[270px]'}`}>
                <motion.div
                    key={activeSubOption}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    transition={{ duration: 0.3 }}
                >
                    {selectedSubOption ? selectedSubOption : <DefaultHome />}
                </motion.div>
            </div>
        </div>
    );
}
