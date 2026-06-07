import { CartProvider } from '@/hooks/useCart';
import Header from '@/sections/Header';
import Hero from '@/sections/Hero';
import Archive from '@/sections/Archive';
import FeaturedCollection from '@/sections/FeaturedCollection';
import Craftsmanship from '@/sections/Craftsmanship';
import Essentials from '@/sections/Essentials';
import Footer from '@/sections/Footer';

function App() {
  return (
    <CartProvider>
      <Header />
      <main>
        <Hero />
        <Archive />
        <FeaturedCollection />
        <Craftsmanship />
        <Essentials />
      </main>
      <Footer />
    </CartProvider>
  );
}

export default App;
