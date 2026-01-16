import "./globals.css";
import AuthProvider from "@/Auth/AuthProvider";
import ClientLayout from "./ClientLayout";

export const metadata = {
  title: "CarHub - Luxury Car Dealer",
  description: "Premium luxury cars for sale.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#050505] flex flex-col selection:bg-lux-gold/30 selection:text-lux-gold font-sans text-neutral-400">
        <AuthProvider>
          <ClientLayout>
            {children}
          </ClientLayout>
        </AuthProvider>
      </body>
    </html>
  );
}
