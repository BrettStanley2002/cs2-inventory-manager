import { useState } from "react";
import "./App.css";
import SkinCard from "./components/SkinCard";
import ItemModal from "./components/ItemModal";
import { sampleItems } from "./data/sampleItems";
import { normalizeInventoryItem } from "./utils/normalizeInventoryItem";

function App() {
  const [searchText, setSearchText] = useState("");
  const [sortOption, setSortOption] = useState("price-high");
  const [selectedRarity, setSelectedRarity] = useState("All");
  const [selectedItem, setSelectedItem] = useState(null);

  const inventoryItems = sampleItems.map(normalizeInventoryItem);

  const rarityOrder = [
    "Covert",
    "Classified",
    "Restricted",
    "Mil-Spec Grade",
    "Industrial Grade",
    "Consumer Grade",
  ];

  const ownedRarities = new Set(inventoryItems.map((item) => item.rarity));

  const rarityOptions = [
    "All",
    ...rarityOrder.filter((rarity) => ownedRarities.has(rarity)),
  ];

  const filteredItems = inventoryItems.filter((item) => {
    const fullName = `${item.weapon} ${item.skin} ${item.exterior}`;
    const matchesSearch = fullName
      .toLowerCase()
      .includes(searchText.toLowerCase());

    const matchesRarity =
      selectedRarity === "All" || item.rarity === selectedRarity;

    return matchesSearch && matchesRarity;
  });

  const sortedItems = [...filteredItems].sort((a, b) => {
    if (sortOption === "price-high") {
      return b.price - a.price;
    }

    if (sortOption === "price-low") {
      return a.price - b.price;
    }

    if (sortOption === "float-low") {
      return (a.float ?? Infinity) - (b.float ?? Infinity);
    }

    if (sortOption === "float-high") {
      return (b.float ?? -Infinity) - (a.float ?? -Infinity);
    }

    if (sortOption === "name-az") {
      return a.skin.localeCompare(b.skin);
    }

    return 0;
  });

  const totalValue = inventoryItems.reduce((total, item) => total + item.price, 0);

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
          <p>{inventoryItems.length} skins tracked</p>
        </div>
      </section>

      <section className="toolbar">
        <input
          type="text"
          placeholder="Search skins..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />

        <select
          value={sortOption}
          onChange={(event) => setSortOption(event.target.value)}
        >
          <option value="price-high">Highest price</option>
          <option value="price-low">Lowest price</option>
          <option value="float-low">Lowest float</option>
          <option value="float-high">Highest float</option>
          <option value="name-az">Name A-Z</option>
        </select>

        <button>Refresh Inventory</button>
      </section>

      <section className="rarity-filter-row">
        {rarityOptions.map((rarity) => (
          <button
            key={rarity}
            className={selectedRarity === rarity ? "active" : ""}
            onClick={() => setSelectedRarity(rarity)}
          >
            {rarity}
          </button>
        ))}
      </section>

      <section className="inventory-summary">
        Showing {sortedItems.length} of {inventoryItems.length} skins
      </section>

      <section className="inventory-grid">
        {sortedItems.map((item) => (
          <SkinCard item={item} key={item.id} onClick={setSelectedItem} />
        ))}
      </section>

      <ItemModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </main>
  );
}

export default App;