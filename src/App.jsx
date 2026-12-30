import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Wishlist from './pages/Wishlist';
import Bag from './pages/Bag';
import Checkout from './pages/Checkout';
import OrderConfirmation from './pages/OrderConfirmation';
import TrackOrder from './pages/TrackOrder';
import Collection from './pages/Collection';
import ProductDetail from './pages/ProductDetail';
import Contact from './pages/Contact';
import Faqs from './pages/Faqs';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Returns from './pages/Returns';
import Shipping from './pages/Shipping';
import SizeGuide from './pages/SizeGuide';
import Terms from './pages/Terms';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/bag" element={<Bag />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-confirmation" element={<OrderConfirmation />} />
        <Route path="/track-order" element={<TrackOrder />} />
        <Route path="/cart" element={<Navigate to="/bag" replace />} />
        <Route path="/collections/:collectionId" element={<Collection />} />
        <Route path="/collections/:collectionId/:productSlug" element={<ProductDetail />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/pages/contact.html" element={<Contact />} />
        <Route path="/faqs" element={<Faqs />} />
        <Route path="/pages/faqs.html" element={<Faqs />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/pages/privacy-policy.html" element={<PrivacyPolicy />} />
        <Route path="/returns" element={<Returns />} />
        <Route path="/pages/returns.html" element={<Returns />} />
        <Route path="/shipping" element={<Shipping />} />
        <Route path="/pages/shipping.html" element={<Shipping />} />
        <Route path="/size-guide" element={<SizeGuide />} />
        <Route path="/pages/size-guide.html" element={<SizeGuide />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/pages/terms.html" element={<Terms />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
    </StoreProvider>
  );
}
