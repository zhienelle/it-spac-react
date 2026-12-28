import ServicesSection from "@/components/home/ServicesSection";
import NewsSection from "@/components/home/NewsSection";
import ClientsSection from "@/components/home/ClientsSection";
import HomeHero from "@/components/home/HomeHero";
import CareerNewsletter from "@/components/home/CareerNewsletter";

export default function Home() {
    return (
        <main className="home-page">
            <HomeHero />
            <ServicesSection />
            <NewsSection />
            <ClientsSection />
            <CareerNewsletter />
        </main>
    );
}
