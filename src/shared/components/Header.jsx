import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
} from "@/shared/ui/dropdown-menu";

import {
    Sheet,
    SheetTrigger,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetDescription
} from "@/shared/ui/sheet";

import { Input } from "@/shared/ui/input";
import MegaMenu from "@/shared/components/MegaMenu";

import Logo from "@/assets/Logo.png";

import {
    MapPin,
    Heart,
    Repeat,
    ShoppingCart,
    User,
    Menu,
    ChevronDown,
    Search,
    ChevronRight
} from "lucide-react";

export default function Header() {
    return (
        <header className="w-full bg-background text-foreground">

            {/* ======================================================
               TOP BAR
            ====================================================== */}
            <div className="w-full bg-primary text-foreground text-xs md:text-sm py-2 font-semibold">
                <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">

                    {/* Dirección */}
                    <div className="flex items-center gap-2">
                        <MapPin size={18} />
                        <span className="hidden sm:block">
                            Av. Garcilaso de la Vega 1256, Lima 15001
                        </span>
                    </div>

                    {/* Selector de moneda */}
                    <DropdownMenu>
                        <DropdownMenuTrigger className="flex items-center gap-1 cursor-pointer">
                            PEN <ChevronDown size={14} />
                        </DropdownMenuTrigger>

                        <DropdownMenuContent>
                            <DropdownMenuItem>PEN</DropdownMenuItem>
                            <DropdownMenuItem>USD</DropdownMenuItem>
                            <DropdownMenuItem>EUR</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>

                </div>
            </div>

            {/* ======================================================
               DESKTOP HEADER
            ====================================================== */}
            <div className="hidden md:block w-full bg-background shadow-[0_8px_20px_rgba(0,0,0,0.25)]">
                <div className="max-w-7xl mx-auto px-4 py-5 pb-0">

                    <div className="grid grid-cols-[auto_1fr_auto] gap-10 items-start">

                        {/* ------------------------------- LOGO ------------------------------- */}
                        <div className="flex flex-col justify-start">
                            <img
                                src={Logo}
                                alt="Logo"
                                className="h-24 w-auto object-contain"
                            />
                        </div>

                        {/* ------------------------ SEARCH + MEGAMENU + LINKS ------------------------ */}
                        <div className="flex flex-col gap-5">

                            {/* Search */}
                            <div className="relative w-full">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                <Input
                                    placeholder="Busca tu producto..."
                                    className="w-full pl-12 h-14 rounded-xl bg-white text-black border-none shadow-lg"
                                />
                            </div>

                            {/* Navigation */}
                            <div className="flex items-center gap-10">

                                {/* ---- NUEVO MEGAMENU ---- */}
                                <MegaMenu />

                                {/* LINKS */}
                                <div className="flex items-center gap-8 font-bold text-sm">
                                    <a className="text-primary hover:opacity-80 transition" href="#">OFERTAS</a>
                                    <a className="hover:text-primary transition" href="#">MÁS VENDIDOS</a>
                                    <a className="hover:text-primary transition" href="#">NUEVOS</a>
                                    <a className="hover:text-primary transition" href="#">SERVICIOS</a>
                                    <a className="hover:text-primary transition" href="#">NOSOTROS</a>
                                </div>

                            </div>
                        </div>

                        {/* ------------------ ICONOS + BOTÓN ARMAR PC ------------------ */}
                        <div className="flex flex-col">

                            {/* Iconos */}
                            <div className="flex items-center gap-8 mt-3">
                                <Heart size={32} className="cursor-pointer hover:text-primary transition" />
                                <Repeat size={32} className="cursor-pointer hover:text-primary transition" />

                                <div className="relative cursor-pointer">
                                    <ShoppingCart size={32} className="hover:text-primary transition" />
                                    <span className="absolute -top-2 -right-2 bg-primary text-white text-xs font-bold rounded-full w-5 h-5 grid place-items-center">
                                        2
                                    </span>
                                </div>

                                <User size={32} className="cursor-pointer hover:text-primary transition" />
                            </div>

                            {/* Arma tu PC */}
                            <button className="flex items-center h-12 pl-5 pr-0 bg-white rounded-xl text-black font-semibold hover:shadow-xl transition overflow-hidden whitespace-nowrap mt-4 shadow-lg">
                                <span className="pr-4 text-sm">
                                    Arma tu <span className="text-primary font-bold">PC completa</span> aquí
                                </span>
                                <span className="bg-primary h-full px-4 flex items-center justify-center">
                                    <ChevronRight size={20} className="text-white" />
                                </span>
                            </button>

                        </div>

                    </div>
                </div>
            </div>

            {/* ======================================================
               MOBILE HEADER
            ====================================================== */}
            <div className="md:hidden w-full bg-background">

                <div className="flex items-center gap-4 px-4 py-4">

                    {/* Menú lateral */}
                    <Sheet>
                        <SheetTrigger>
                            <Menu size={28} />
                        </SheetTrigger>

                        <SheetContent side="left" className="w-72 bg-background text-foreground">
                            <SheetHeader>
                                <SheetTitle className="text-lg">Menú</SheetTitle>
                                <SheetDescription>Explora nuestras secciones</SheetDescription>
                            </SheetHeader>

                            <nav className="mt-6 space-y-4 text-base">
                                <a className="block hover:text-primary" href="#">Ofertas</a>
                                <a className="block hover:text-primary" href="#">Más vendidos</a>
                                <a className="block hover:text-primary" href="#">Nuevos</a>
                                <a className="block hover:text-primary" href="#">Servicios</a>
                                <a className="block hover:text-primary" href="#">Nosotros</a>

                                <hr className="border-border" />

                                <h4 className="font-semibold mt-4">Categorías</h4>

                                <a className="block hover:text-primary text-sm" href="#">Laptops</a>
                                <a className="block hover:text-primary text-sm" href="#">Componentes</a>
                                <a className="block hover:text-primary text-sm" href="#">Periféricos</a>
                            </nav>
                        </SheetContent>
                    </Sheet>

                    {/* Logo */}
                    <img src={Logo} alt="Logo" className="h-10 w-auto object-contain" />

                    {/* Iconos */}
                    <div className="flex items-center gap-3 ml-auto">
                        <div className="relative cursor-pointer">
                            <ShoppingCart />
                            <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full w-5 h-5 grid place-items-center">2</span>
                        </div>
                        <User />
                    </div>
                </div>

                {/* Search mobile */}
                <div className="px-4 pb-4">
                    <div className="relative w-full">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                        <Input placeholder="Busca tu producto..." className="w-full pl-12 h-12 rounded-xl bg-white text-black" />
                    </div>
                </div>
            </div>

        </header>
    );
}
