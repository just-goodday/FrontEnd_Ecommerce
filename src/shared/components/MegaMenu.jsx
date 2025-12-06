import { useState, useRef, useEffect } from "react";
import { ChevronRight, Menu } from "lucide-react";

export default function CascadeMenu() {

    const submenus = {
        "pc-completa": {
            title: "PC COMPLETA",
            items: ["PC GAMER", "PC BASICAS", "MINI PC"]
        },
        "componentes": {
            title: "COMPONENTES PC",
            items: [
                { name: "PLACA MADRE", subitems: ["AMD", "INTEL"] },
                { name: "PROCESADORES", subitems: ["AMD RYZEN", "INTEL CORE"] },
                { name: "MEMORIA RAM", subitems: ["DDR4", "DDR5"] },
                { name: "ALMACENAMIENTO", subitems: ["SSD EXTERNO", "SSD M.2", "DISCO DURO"] },
                { name: "TARJETAS DE VIDEO", subitems: ["AMD RADEON", "NVIDIA GFORCE GTX", "NVIDIA GFORCE RTX"] },
                { name: "FUENTES DE PODER", subitems: ["FUENTE CERTIFICADA", "FUENTE REAL"] },
                { name: "COOLER/REFRIGERACIÓN", subitems: ["COOLER DE STOCK", "REFRIGERACIÓN LIQUIDA"] }
            ]
        },
        "laptop": {
            title: "LAPTOP",
            items: ["LAPTOP GAMER", "LAPTOP AMD", "LAPTOP INTEL"]
        },
        "teclado": {
            title: "TECLADO",
            items: [
                { name: "TECLADO MECANICO" },
                { name: "TECLADO BLUETOOTH" },
            ]
        },
        "mouse": {
            title: "MOUSE",
            items: ["MOUSE GAMER", "MOUSE GAMER WIRELESS"]
        },
        "auriculares": {
            title: "AURICULARES",
            items: ["AURICULARES GAMING", "AURICULARES BLUETOOTH"]
        },
        "accesorios": {
            title: "ACCESORIOS GAMER DE PC",
            items: ["MICRÓFONOS", "AUDIFONOS PC", "MOUSEPADS"]
        },
        "monitores": {
            title: "MONITOR",
            items: [
                { name: "MONITOR GAMING" },
                { name: "MONITORES 15-20 PULGADAS" },
                { name: "MONITORES 21-24 PULGADAS" },
                { name: "MONITORES 25-28 PULGADAS" },
                { name: "MONITORES 29-55 PULGADAS" },
            ]
        },
        "software": {
            title: "SOFTWARE/PROGRAMAS",
            items: ["MICROSOFT", "ANTIVIRUS"]
        },
        "sillas": { title: "SILLAS GAMER", items: [] },
        "servicios": { title: "SERVICIOS", items: ["SOFTWARE", "SOPORTE"] },
        "cases": { title: "CASES", items: [] }
    };

    const [isOpen, setIsOpen] = useState(false);
    const [activeSubmenu, setActiveSubmenu] = useState(null);
    const [activeL2Item, setActiveL2Item] = useState(null);

    // NUEVOS ESTADOS PARA ALINEACIÓN DINÁMICA
    const [l2Align, setL2Align] = useState("top"); // 'top' | 'bottom'
    const [l3Align, setL3Align] = useState("top"); // 'top' | 'bottom'

    const menuRef = useRef(null);
    const timerRef = useRef(null);
    const debounceL1Ref = useRef(null);
    const debounceL2Ref = useRef(null);

    const openMenu = () => {
        if (timerRef.current) clearTimeout(timerRef.current);
        setIsOpen(true);
    };

    const closeMenu = () => {
        timerRef.current = setTimeout(() => {
            setIsOpen(false);
            setActiveSubmenu(null);
            setActiveL2Item(null);
        }, 200);
    };

    // --- LÓGICA NIVEL 1 -> 2 (Mejorada con Detección de Viewport) ---
    const handleL1MouseEnter = (id, e) => {
        // 1. Calculamos la posición visual INMEDIATAMENTE
        const rect = e.currentTarget.getBoundingClientRect();
        const midpoint = window.innerHeight / 2;
        // Si el elemento está más abajo de la mitad de la pantalla, el menú sale hacia arriba
        const isBottomHalf = rect.top > midpoint;
        setL2Align(isBottomHalf ? "bottom" : "top");

        // 2. Lógica de Activación (Debounce)
        if (activeSubmenu === id) return;
        if (debounceL1Ref.current) clearTimeout(debounceL1Ref.current);

        debounceL1Ref.current = setTimeout(() => {
            setActiveSubmenu(id);
            setActiveL2Item(null);
        }, 100);
    };

    // --- LÓGICA NIVEL 2 -> 3 (Mejorada con Detección de Viewport) ---
    const handleL2MouseEnter = (name, hasSub, e) => {
        if (!hasSub) {
            if (debounceL2Ref.current) clearTimeout(debounceL2Ref.current);
            setActiveL2Item(null);
            return;
        }

        // 1. Calculamos la posición visual INMEDIATAMENTE
        const rect = e.currentTarget.getBoundingClientRect();
        const midpoint = window.innerHeight / 2;
        const isBottomHalf = rect.top > midpoint;
        setL3Align(isBottomHalf ? "bottom" : "top");

        // 2. Lógica de Activación
        if (activeL2Item === name) return;
        if (debounceL2Ref.current) clearTimeout(debounceL2Ref.current);

        debounceL2Ref.current = setTimeout(() => {
            setActiveL2Item(name);
        }, 150);
    };

    const hasSubitems = (item) => typeof item === "object" && item.subitems?.length > 0;
    const getItemName = (item) => (typeof item === "object" ? item.name : item);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setIsOpen(false);
                setActiveSubmenu(null);
                setActiveL2Item(null);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const menuKeys = Object.keys(submenus);

    return (
        <div
            className="relative inline-block nav-tab"
            ref={menuRef}
            onMouseEnter={openMenu}
            onMouseLeave={closeMenu}
        >
            <style>{`
                @keyframes slideDownFade {
                    from { opacity: 0; transform: translateY(-10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes slideRightFade {
                    from { opacity: 0; transform: translateX(-10px); }
                    to { opacity: 1; transform: translateX(0); }
                }
                .animate-slide-down {
                    animation: slideDownFade 0.2s ease-out forwards;
                }
                .animate-slide-right {
                    animation: slideRightFade 0.2s ease-out forwards;
                }
            `}</style>

            {/* BOTÓN ACTUALIZADO PARA PARECERSE A LA FOTO */}
            <button className="
                flex items-center gap-3
                bg-[#13C888] text-white 
                px-6 py-3 
                rounded-t-xl
                uppercase font-bold text-base tracking-wide
                hover:bg-[#10b379] transition-all
            ">
                Categorías 
                <Menu size={28} strokeWidth={2.5} /> {/* Ícono de hamburguesa */}
            </button>

            {isOpen && (
                <div className="
                    absolute top-full left-0 bg-[#1a1a1a] min-w-[296px]
                    rounded-bl-lg rounded-br-lg shadow-xl z-9999
                    animate-slide-down
                ">
                    <div className="p-4">
                        {menuKeys.map((id) => {
                            const submenu = submenus[id];
                            const isActive = activeSubmenu === id;
                            const hasChildren = submenu.items.length > 0;

                            return (
                                <div 
                                    key={id} 
                                    className="relative"
                                    // AQUI PASAMOS EL EVENTO 'e' PARA CALCULAR POSICIÓN REAL
                                    onMouseEnter={(e) => handleL1MouseEnter(id, e)}
                                >
                                    {/* ITEM PRINCIPAL */}
                                    <a
                                        className={`
                                            flex justify-between items-center text-white px-4 py-3 rounded-md my-1 cursor-pointer
                                            ${isActive ? "bg-[#13C888] text-black pl-6" : "hover:bg-[#13C888] hover:text-black hover:pl-6"}
                                            transition-all duration-200 ease-out
                                        `}
                                    >
                                        <span>{submenu.title}</span>
                                        {hasChildren && (
                                            <ChevronRight 
                                                size={14} 
                                                className={`
                                                    transition-transform duration-200 
                                                    ${isActive ? "rotate-0 text-black" : "rotate-90 text-gray-400"}
                                                `} 
                                            />
                                        )}
                                    </a>

                                    {/* NIVEL 2 */}
                                    {isActive && hasChildren && (
                                        <div 
                                            className={`
                                                absolute left-full 
                                                ml-4 
                                                min-w-[280px] bg-[#252525]
                                                rounded-tr-lg rounded-br-lg shadow-lg z-10000
                                                animate-slide-right
                                                /* USAMOS EL ESTADO CALCULADO DINÁMICAMENTE */
                                                ${l2Align === "bottom" ? "bottom-0 rounded-br-lg rounded-tr-lg" : "top-0 rounded-tr-lg rounded-br-lg"}
                                            `}
                                        >
                                            <div className="absolute right-full top-0 h-full w-2 bg-transparent" />

                                            <div className="p-6">
                                                <h3 className="text-[#13C888] text-lg font-bold mb-4 uppercase border-b border-[#13C888] pb-2">
                                                    {submenu.title}
                                                </h3>

                                                {submenu.items.map((item, i) => {
                                                    const name = getItemName(item);
                                                    const active = activeL2Item === name;
                                                    const sub = hasSubitems(item);

                                                    return (
                                                        <div
                                                            key={i}
                                                            className={`relative rounded-md duration-200 ${active ? "bg-[rgba(19,200,136,0.15)]" : ""}`}
                                                            // PASAMOS EL EVENTO 'e' AQUÍ TAMBIÉN
                                                            onMouseEnter={(e) => handleL2MouseEnter(name, sub, e)}
                                                        >
                                                            <a
                                                                className={`
                                                                    block text-white py-3 px-3 rounded-md transition-all duration-200
                                                                    ${active ? "text-[#13C888] pl-4" : "hover:text-[#13C888] hover:pl-4 hover:bg-[rgba(19,200,136,0.1)]"}
                                                                    ${sub ? "flex justify-between items-center" : ""}
                                                                `}
                                                            >
                                                                {name}
                                                                {sub && <ChevronRight size={12} />}
                                                            </a>

                                                            {/* NIVEL 3 */}
                                                            {sub && active && (
                                                                <div
                                                                    key={name}
                                                                    className={`
                                                                        absolute left-full ml-6 
                                                                        min-w-[260px] bg-[#2b2b2b]
                                                                        rounded-lg shadow-xl z-10002
                                                                        /* USAMOS EL ESTADO CALCULADO DINÁMICAMENTE */
                                                                        ${l3Align === "bottom" ? "bottom-0" : "top-0"} 
                                                                        animate-slide-right
                                                                    `}
                                                                >
                                                                    <div className="absolute right-full top-0 h-full w-6 bg-transparent" />
                                                                    <div className="p-5">
                                                                        <h4 className="text-[#13C888] text-base font-bold mb-3 uppercase border-b border-[#13C888]/40 pb-2">
                                                                            {name}
                                                                        </h4>
                                                                        {item.subitems.map((s, j) => (
                                                                            <a key={j} className="
                                                                                block text-white/90 py-2 px-3 rounded
                                                                                hover:text-[#13C888] hover:pl-4 hover:bg-[rgba(19,200,136,0.1)] transition-all duration-200
                                                                            ">
                                                                                {s}
                                                                            </a>
                                                                        ))}
                                                                    </div>
                                                                </div>
                                                            )}
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}