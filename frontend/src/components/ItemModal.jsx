function ItemModal({ item, onClose }) {
  if (!item) {
    return null;
  }

  const floatDisplay = item.float ?? "Pending";
  const paintIndexDisplay = item.paintIndex ?? "Pending";
  const paintSeedDisplay = item.paintSeed ?? "Pending";
  const wearRangeDisplay = item.wearRange ?? "Unknown";

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <section className="item-modal" onClick={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          ×
        </button>

        <div className="modal-image-wrap">
          <div className={`modal-rarity-glow ${item.rarity.toLowerCase()}`} />
          <img src={item.image} alt={`${item.weapon} ${item.skin}`} />
        </div>

        <div className="modal-content">
          <p className="eyebrow">{item.rarity} Skin</p>

          <h2>
            {item.weapon} | {item.skin}
          </h2>

          <div className="modal-meta">
            <span>{item.exterior}</span>
            <span>{item.collection}</span>
          </div>

          <div className="modal-tag-row">
            <span>{item.weaponType}</span>
            <span>{item.statTrak ? "StatTrak" : "Normal"}</span>
            <span>{item.souvenir ? "Souvenir" : "Non-Souvenir"}</span>
            <span>{item.tradable ? "Tradable" : "Not Tradable"}</span>
          </div>

          <div className="modal-stat-grid">
            <div>
              <span>Current Price</span>
              <strong>${item.price.toFixed(2)}</strong>
            </div>

            <div>
              <span>Float Value</span>
              <strong>{floatDisplay}</strong>
            </div>

            <div>
              <span>30D Change</span>
              <strong className={item.change >= 0 ? "positive" : "negative"}>
                {item.change >= 0 ? "+" : ""}
                {item.change}%
              </strong>
            </div>

            <div>
              <span>Paint Index</span>
              <strong>{paintIndexDisplay}</strong>
            </div>

            <div>
              <span>Paint Seed</span>
              <strong>{paintSeedDisplay}</strong>
            </div>

            <div>
              <span>Wear Range</span>
              <strong>{wearRangeDisplay}</strong>
            </div>
          </div>

          <div className="chart-placeholder">
            <span>Price history chart coming soon</span>
          </div>

          <a className="inspect-button" href={item.inspectLink}>
            Open Inspect Link
          </a>
        </div>
      </section>
    </div>
  );
}

export default ItemModal;