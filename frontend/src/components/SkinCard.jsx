function SkinCard({ item, onClick }) {
  const floatDisplay = item.float ?? "Pending";

  return (
    <article className="skin-card" onClick={() => onClick(item)}>
      <div className={`rarity-pill ${item.rarity.toLowerCase()}`}>
        {item.rarity}
      </div>

      <img src={item.image} alt={`${item.weapon} ${item.skin}`} />

      <div className="skin-info">
        <h2>{item.weapon}</h2>
        <h3>{item.skin}</h3>
        <p>{item.exterior}</p>
      </div>

      <div className="skin-stats">
        <div>
          <span>Float</span>
          <strong>{floatDisplay}</strong>
        </div>

        <div>
          <span>Price</span>
          <strong>${item.price.toFixed(2)}</strong>
        </div>

        <div>
          <span>30D</span>
          <strong className={item.change >= 0 ? "positive" : "negative"}>
            {item.change >= 0 ? "+" : ""}
            {item.change}%
          </strong>
        </div>
      </div>
    </article>
  );
}

export default SkinCard;