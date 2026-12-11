import Header from './components/Header/Header.jsx';
import Hero from './components/Hero/Hero';
import PromoBanner from './components/PromoBanner/PromoBanner.jsx';
import MenuSection from './components/MenuSection/MenuSection';
import AboutUs from './components/AboutUs/AboutUs.jsx';
import DeliveryService from './components/DeliveryService/DeliveryService.jsx';
import Newsletter from './components/Newsletter/Newsletter.jsx';
import BrandsStrip from './components/BrandsStrip/BrandsStrip.jsx';
import Footer from './components/Footer/Footer.jsx';

function App() {
  return (
    <div className="app">
      <div
        style={{
          backgroundImage: `url('/images/Burger_BG.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundColor: '#240303',
        }}
      >
        <Header cartCount={2} />
        <Hero />
      </div>

      <main>
        <PromoBanner
          hasPattern
          sectionTitle="Today Deal"
          sectionEmoji="😋"
          offerText="Sale Offer 20% Off"
          offerEmoji="🎉"
          title="Double Cheese Burger"
          description="Get This most Delicious Burger Now and Quench Your Hunger with Friends Now."
          image="/images/today-burger.png"
          imageAlt="Double Cheese Burger"
          onClick={() => {}}
        />

        <MenuSection />

        <PromoBanner
          offerText="Sale Offer 20% Off"
          offerEmoji="🚀"
          highlightTitle="Fastest"
          title="Delivery Service"
          description="Get This most Delicious Burger Now and Quench Your Hunger with Friends Now."
          image="/images/delivery-person.png"
          smokeImage="/images/smoke-trail.png"
          imageAlt="Fastest Delivery Service"
          variant="courier"
          onClick={() => {}}
        />
        <AboutUs onContactClick={() => {}} />
        <DeliveryService />
        <Newsletter />
        <BrandsStrip />
        <Footer />
      </main>
    </div>
  );
}

export default App;
