import { Outlet } from "react-router-dom";
import Header from "@/shared/components/Header";
import Footer from "@/shared/components/Footer";

export default function MainLayout() {
    return (
        <div className="min-h-screen flex flex-col bg-page text-foreground">

            {/* HEADER GLOBAL */}
            <Header />

            {/* CONTENIDO CENTRAL */}
            <main className="flex-1 ">
                <Outlet />
            </main>

            {/* FOOTER GLOBAL */}
            <Footer />

        </div>
    );
}
