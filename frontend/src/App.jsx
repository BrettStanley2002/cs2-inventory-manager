import { useState } from "react";
import "./App.css";
import SkinCard from "./components/SkinCard";
import { sampleItems } from "./data/sampleItems";

function App() {
  const [searchText, setSearchText] = useState("");

  const filteredItems = sampleItems.filter((item) => {
    const fullName = `${item.weapon} ${item.skin} ${item.exterior}`;
    return fullName.toLowerCase().includes(searchText.toLowerCase());
  });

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
        <input
          type="text"
          placeholder="Search skins..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />

        <button>Refresh Inventory</button>
      </section>

      <section className="inventory-summary">
        Showing {filteredItems.length} of {sampleItems.length} skins
      </section>

      <section className="inventory-grid">
        {filteredItems.map((item) => (
          <SkinCard item={item} key={item.id} />
        ))}
      </section>
    </main>
  );
}

export default App;