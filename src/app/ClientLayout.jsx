"use client";
import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const ClientLayout = ({ children }) => {
    const pathname = usePathname();
    // Hide Navbar/Footer on dashboard routes
    const isDashboard = pathname?.startsWith("/dashboard");

    return (
        <>
            {!isDashboard && <Navbar />}
            <main className="flex-grow">
                {children}
            </main>
            {!isDashboard && <Footer />}
        </>
    );
};

export default ClientLayout;
