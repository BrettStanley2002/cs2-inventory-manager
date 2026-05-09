function ItemModal({ item, onClose }) {
  if (!item) {
    return null;
  }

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
          <p className="modal-subtitle">{item.exterior}</p>

          <div className="modal-stat-grid">
            <div>
              <span>Current Price</span>
              <strong>${item.price.toFixed(2)}</strong>
            </div>

            <div>
              <span>Float Value</span>
              <strong>{item.float}</strong>
            </div>

            <div>
              <span>30D Change</span>
              <strong className={item.change >= 0 ? "positive" : "negative"}>
                {item.change >= 0 ? "+" : ""}
                {item.change}%
              </strong>
            </div>
          </div>

          <div className="chart-placeholder">
            <span>Price history chart coming soon</span>
          </div>

          <button className="inspect-button">Open Inspect Link</button>
        </div>
      </section>
    </div>
  );
}

export default ItemModal;