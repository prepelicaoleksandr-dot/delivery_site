import Hero from '../components/Hero/Hero';
import PromoBanner from '../components/PromoBanner/PromoBanner.jsx';
import MenuSection from '../components/MenuSection/MenuSection';
import AboutUs from '../components/AboutUs/AboutUs.jsx';
import DeliveryService from '../components/DeliveryService/DeliveryService.jsx';
import Newsletter from '../components/Newsletter/Newsletter.jsx';
import BrandsStrip from '../components/BrandsStrip/BrandsStrip.jsx';

function HomePage({ menuItems = [], onAddToCart, onOpenCart }) {
  const handlePromoBurgerClick = () => {
    const promoBurger =
      menuItems.find((item) => item.id === 'burger-2' && item.isAvailable !== false) ||
      menuItems.find((item) => item.isAvailable !== false);

    if (promoBurger && onAddToCart) {
      onAddToCart(promoBurger);
      onOpenCart?.();
    }
  };

  return (
    <>
      <Hero />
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
          onClick={handlePromoBurgerClick}
        />

        <MenuSection menuItems={menuItems} onAddToCart={onAddToCart} />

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
        />
        <AboutUs onContactClick={() => {}} />
        <DeliveryService />
        <Newsletter />
        <BrandsStrip />
      </main>
    </>
  );
}

export default HomePage;
