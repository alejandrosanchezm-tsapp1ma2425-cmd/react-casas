import Button from '../button/button';
import './house-card.css';

function HouseCard({ imgSrc, tittle, price, city, rooms }) {
  const handleClick = () => {
    console.log(`Ver detalles de ${title}`);
  };

  return (
    <div className="house-card">
      <img src={imgSrc} alt={tittle} />
      <h2>{tittle}</h2>
      <p><strong>Precio:</strong> €{price.toLocaleString()}</p>
      <p><strong>Ciudad:</strong> {city}</p>
      <p><strong>Habitaciones:</strong> {rooms}</p>
      <Button
        type="primary"
        text="Ver detalles"
        size="large"
        action={handleClick}
      />
    </div>
  );
}

export default HouseCard;