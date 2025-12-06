import { Facebook, Instagram, Phone, Mail } from "lucide-react";

import Visa from "@/assets/Visa.png"
import Brandhisto from "@/assets/brandhisto.png"

export default function Footer() {
    return (
        <footer className="w-full bg-background text-foreground mt-20 pt-14 border-t border-border relative overflow-hidden">

            {/* Efecto radial sutil PRO */}
            <div className="absolute inset-0 pointer-events-none opacity-10 bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.4),transparent_70%)]" />

            {/* CONTENEDOR PRINCIPAL */}
            <div className="relative max-w-7xl mx-auto px-6 grid gap-12 md:grid-cols-4">

                {/* ====================== SOBRE DATA STORE ====================== */}
                <div className="space-y-5">
                    <h3 className="text-xl font-semibold tracking-wide mb-4">
                        Sobre Data Store
                    </h3>

                    <p className="text-sm leading-relaxed text-muted-foreground">
                        Llevamos la mejor tecnología a tus manos, con equipos potentes,
                        componentes de calidad y un servicio en el que puedes confiar.
                    </p>

                    {/* CONTACTO */}
                    <div className="flex flex-col space-y-3 pt-2">
                        <div className="flex items-center gap-3 group cursor-pointer">
                            <Phone size={18} className="text-primary group-hover:scale-110 transition" />
                            <span className="border-b border-primary group-hover:text-primary transition">
                                +51 924678713
                            </span>
                        </div>

                        <div className="flex items-center gap-3 group cursor-pointer">
                            <Mail size={18} className="text-primary group-hover:scale-110 transition" />
                            <span className="border-b border-primary group-hover:text-primary transition">
                                datastore@gmail.com
                            </span>
                        </div>
                    </div>
                </div>

                {/* ====================== CUENTA ====================== */}
                <div>
                    <h3 className="text-xl font-semibold tracking-wide mb-4">Cuenta</h3>

                    <ul className="space-y-2 text-sm text-muted-foreground">
                        {["Mi cuenta", "Pedidos", "Mi carrito", "Lista de deseos", "Configuración"].map(
                            (item, index) => (
                                <li key={index}>
                                    <a
                                        href="#"
                                        className="hover:text-primary transition flex items-center gap-2"
                                    >
                                        {item === "Mi carrito" ? (
                                            <span className="text-foreground font-semibold">{item}</span>
                                        ) : (
                                            item
                                        )}
                                    </a>
                                </li>
                            )
                        )}
                    </ul>
                </div>

                {/* ====================== AYUDA ====================== */}
                <div>
                    <h3 className="text-xl font-semibold tracking-wide mb-4">Ayuda</h3>

                    <ul className="space-y-2 text-sm text-muted-foreground">
                        {[
                            "Política de cookies",
                            "Términos y condiciones",
                            "Política de garantía",
                            "Política de reembolso",
                        ].map((item, index) => (
                            <li key={index}>
                                <a href="#" className="hover:text-primary transition">
                                    {item}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* ====================== OTROS LINKS ====================== */}
                <div>
                    <h3 className="text-xl font-semibold tracking-wide mb-4">Otros links</h3>

                    <ul className="space-y-2 text-sm text-muted-foreground">
                        {["Contacto", "Medios de pago", "Lista de distribución"].map(
                            (item, index) => (
                                <li key={index}>
                                    <a href="#" className="hover:text-primary transition">
                                        {item}
                                    </a>
                                </li>
                            )
                        )}
                    </ul>

                    {/* LIBRO DE RECLAMACIONES */}
                    <div className="mt-5 cursor-pointer group flex items-center gap-3">
                        <div className="w-12 h-12 bg-primary/15 border border-primary rounded-lg grid place-items-center group-hover:bg-primary/30 transition">
                            {/* Ícono estilo libro */}
                            <svg
                                width="28"
                                height="28"
                                viewBox="0 0 24 24"
                                className="text-primary group-hover:scale-110 transition"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                                <path d="M20 22V2H6a2 2 0 0 0-2 2v17" />
                            </svg>
                        </div>

                        <div className="text-xs font-semibold text-primary leading-tight">
                            <p>LIBRO DE</p>
                            <p>RECLAMACIONES</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* ====================== SECCIÓN INFERIOR ====================== */}
            <div className="max-w-7xl mx-auto px-6 mt-14 py-6 border-t border-border flex flex-col md:flex-row items-center justify-between gap-6">

                {/* REDES (círculos pro) */}
                <div className="flex items-center gap-4">
                    {[
                        <Facebook size={20} />,
                        <span className="text-lg font-bold">Tk</span>,
                        <Instagram size={20} />,
                    ].map((icon, i) => (
                        <a
                            key={i}
                            href="#"
                            className="w-11 h-11 rounded-full bg-primary/20 border border-primary/40 text-primary grid place-items-center hover:bg-primary hover:text-white hover:border-primary transition-all duration-300 hover:shadow-[0_0_12px_rgba(0,255,170,0.7)]"
                        >
                            {icon}
                        </a>
                    ))}
                </div>

                {/* COPYRIGHT */}
                <p className="text-sm text-muted-foreground">
                    Data Store SAC © 2025
                </p>

                {/* MÉTODOS DE PAGO */}
                <div className="flex items-center gap-4">
                    <img src={Visa} alt="Visa" className="h-6 opacity-80 hover:opacity-100 transition" />
                    <img src={Brandhisto} alt="Mastercard" className="h-6 opacity-80 hover:opacity-100 transition" />
                </div>
            </div>
        </footer>
    );
}
