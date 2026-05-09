import "./App.css";

const sampleItems = [
  {
    id: 1,
    weapon: "M4A1-S",
    skin: "Printstream",
    exterior: "Factory New",
    rarity: "Covert",
    float: 0.0312,
    price: 413.22,
    change: 8.4,
    image:
      "https://placehold.co/500x300/111827/ffffff?text=CS2+Skin",
  },
  {
    id: 2,
    weapon: "AK-47",
    skin: "Redline",
    exterior: "Field-Tested",
    rarity: "Classified",
    float: 0.2177,
    price: 48.91,
    change: -2.1,
    image:
      "https://placehold.co/500x300/111827/ffffff?text=CS2+Skin",
  },
  {
    id: 3,
    weapon: "AWP",
    skin: "Asiimov",
    exterior: "Field-Tested",
    rarity: "Covert",
    float: 0.2944,
    price: 126.5,
    change: 3.7,
    image:
      "https://placehold.co/500x300/111827/ffffff?text=CS2+Skin",
  },
  {
    id: 4,
    weapon: "USP-S",
    skin: "Cortex",
    exterior: "Minimal Wear",
    rarity: "Classified",
    float: 0.1021,
    price: 13.84,
    change: 1.2,
    image:
      "https://placehold.co/500x300/111827/ffffff?text=CS2+Skin",
  },
];

function App() {
  const totalValue = sampleItems.reduce((total, item) => total + item.price, 0);

  return (
    <main className="app-shell">
      <section className="hero">
        <div>
          <p className="eyebrow">Local CS2 Portfolio Dashboard</p>
          <h1>CS2 Inventory Manager</h1>
          <p className="subtitle">
            Track your skins, floats, prices, and inventory net worth from one
            clean local app.
          </p>
        </div>

        <div className="net-worth-card">
          <span>Total Inventory Value</span>
          <strong>${totalValue.toFixed(2)}</strong>
          <p>{sampleItems.length} skins tracked</p>
        </div>
      </section>

      <section className="toolbar">
        <input type="text" placeholder="Search skins..." />
        <button>Refresh Inventory</button>
      </section>

      <section className="inventory-grid">
        {sampleItems.map((item) => (
          <article className="skin-card" key={item.id}>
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
                <strong>{item.float}</strong>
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
        ))}
      </section>
    </main>
  );
}

export default App;