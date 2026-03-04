import Hero from "@/components/ui/Hero";
import FeatureCards from "@/components/ui/FeatureCards";
import CTA from "@/components/ui/CTA";
import Footer from "@/components/layout/Footer";

export default function Home() {
    return (
        <div className="flex flex-col items-center w-full">
            <Hero />
            <div className="w-full max-w-7xl mx-auto px-4 md:px-8 mt-10 md:mt-20">
                <FeatureCards />
            </div>
            <div className="w-full max-w-7xl mx-auto px-4 md:px-8 mt-20 mb-20">
                <CTA />
            </div>
            <Footer />
        </div>
    );
}
