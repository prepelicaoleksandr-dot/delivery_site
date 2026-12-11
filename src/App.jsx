import Header from './components/Header/Header.jsx';
import Hero from './components/Hero/Hero';
import PromoBanner from './components/PromoBanner/PromoBanner.jsx';
import MenuSection from './components/MenuSection/MenuSection';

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
      </main>
    </div>
  );
}

export default App;
