import {FinderBanner,RecentProducts} from '@/components/shopping/ShoppingTools';
import Navbar from '../components/landing/Navbar';
import Hero from '../components/landing/Hero';
import Categories from '../components/landing/Categories';
import Products from '../components/landing/Products';
import WhyUs from '../components/landing/WhyUs';
import TradeIn from '../components/landing/TradeIn';
import DeliveryGuarantee from '../components/landing/DeliveryGuarantee';
import About from '../components/landing/About';
import Testimonials from '../components/landing/Testimonials';
import Contact from '../components/landing/Contact';
import Footer from '../components/landing/Footer';
import FloatingButtons from '../components/landing/FloatingButtons';
import CallbackModal from '../components/landing/CallbackModal';
import { useState } from 'react';

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('callback');
  const [selectedProduct,setSelectedProduct]=useState(null);
  const openCallback=(product=null)=>{setSelectedProduct(product?.id?product:null);setModalMode('callback');setModalOpen(true)};

  return (
    <div className="za-premium za-home font-sans bg-white text-gray-900 overflow-x-hidden">
      <Navbar onCallbackClick={openCallback} />
      <main>
        <Hero onCallbackClick={openCallback} />
        <Categories />
        <FinderBanner/>
        <Products onCallbackClick={openCallback} />
        <RecentProducts/>
        <WhyUs />
        <TradeIn onCallbackClick={() => { setSelectedProduct(null);setModalMode('tradein'); setModalOpen(true); }} />
        <DeliveryGuarantee />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <FloatingButtons onCallbackClick={openCallback} />
      {modalOpen && <CallbackModal onClose={() => setModalOpen(false)} mode={modalMode} product={selectedProduct} />}
    </div>
  );
}