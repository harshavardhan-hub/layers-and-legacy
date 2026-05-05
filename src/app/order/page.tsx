import Footer from '@/components/Footer';
import OrderCTASection from '@/components/home/OrderCTASection';

export const metadata = {
  title: 'Order | Layers & Legacy',
};

export default function OrderPage() {
  return (
    <main>
      <div style={{ paddingTop: 'calc(var(--nav-height) + var(--spacing-xl))', backgroundColor: 'var(--bg-warm)', minHeight: '100vh' }}>
        <OrderCTASection />
      </div>
      <Footer />
    </main>
  );
}
