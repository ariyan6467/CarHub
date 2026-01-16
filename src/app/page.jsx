import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import Features from '@/components/LandingSections/Features';
import Categories from '@/components/LandingSections/Categories';
import Inventory from '@/components/Inventory';
import Highlights from '@/components/LandingSections/Highlights';
import Services from '@/components/Services';
import Testimonials from '@/components/LandingSections/Testimonials';
import Blogs from '@/components/LandingSections/Blogs';
import FAQs from '@/components/LandingSections/FAQs';
import Newsletter from '@/components/LandingSections/Newsletter';
import CallToAction from '@/components/LandingSections/CallToAction';
import FloatingChat from '@/components/FloatingChat';

export default function Home() {
    return (
        <div className="bg-lux-black min-h-screen">
            <Hero />
            <Stats />
            <Features />
            <Categories />
            <Highlights />
            <Inventory />
            <Services />
            <Testimonials />
            <Blogs />
            <FAQs />
            <Newsletter />
            <CallToAction />
            <FloatingChat />
        </div>
    );
}
