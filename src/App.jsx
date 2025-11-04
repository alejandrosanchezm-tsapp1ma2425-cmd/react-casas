import housesData from './data/houses.js';
import HouseCard from './components/house-card/house-card';
import './App.css';

function App() {
  return (
    <div className="app">
      <h1>Viviendas en alquiler</h1>
      <div className="houses-container">
        {housesData.map((house) => (
          <HouseCard
            key={house.id}
            imgSrc={house.image}
            tittle={house.tittle}
            price={house.price}
            city={house.city}
            rooms={house.rooms}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
