import HeroSection from '@/components/home/HeroSection';
import SignatureCakeSection from '@/components/home/SignatureCakeSection';
import OurCraftSection from '@/components/home/OurCraftSection';
import CakeGallerySection from '@/components/home/CakeGallerySection';
import GlutenFreeSection from '@/components/home/GlutenFreeSection';
import TestimonialSection from '@/components/home/TestimonialSection';
import OrderCTASection from '@/components/home/OrderCTASection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <HeroSection />
      <SignatureCakeSection />
      <OurCraftSection />
      <CakeGallerySection />
      <GlutenFreeSection />
      <TestimonialSection />
      <OrderCTASection />
      <Footer />
    </main>
  );
}
