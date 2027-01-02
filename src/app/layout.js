
import { Anton, Lato } from "next/font/google";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./globals.css";
import "./interior-layout.css";

import SiteMasthead from "@/components/SiteMasthead";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";

const anton = Anton({
    weight: "400",
    subsets: ["latin"],
    variable: "--font-anton",
    display: "swap",
});

const lato = Lato({
    weight: ["400", "700", "900"],
    subsets: ["latin"],
    variable: "--font-lato",
    display: "swap",
});

export const metadata = {
    title: "SPAC Information Technology Inc.",
    description:
        "IT staffing, outsourcing, and technology solutions built around your business needs.",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" className={`${anton.variable} ${lato.variable}`}>
            <body>
              <SiteMasthead />
              <Navbar />
              {children}
              <Footer />
              <ScrollReveal />
            </body>
        </html>
    );
}
