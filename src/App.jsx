import Header from './components/Header/Header.jsx';
import Hero from './components/Hero/Hero';
import TodayDeal from './components/TodayDeal/TodayDeal';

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
        <TodayDeal />
      </main>
    </div>
  );
}

export default App;
