import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "@/app/layout/MainLayout";

// Página de prueba
function HomePage() {
    return (
        <div className="p-10 text-center text-xl">
            <h1>Home Page funcionando 🎉</h1>
            <p>Si ves el Header y el Footer, todo está correcto.</p>
        </div>
    );
}

export default function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>

                {/* LAYOUT GLOBAL */}
                <Route element={<MainLayout />}>

                    {/* RUTAS */}
                    <Route path="/" element={<HomePage />} />

                </Route>

            </Routes>
        </BrowserRouter>
    );
}
