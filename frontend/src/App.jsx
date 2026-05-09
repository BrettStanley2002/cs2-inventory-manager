import { useEffect, useState } from "react";
import "./App.css";
import SkinCard from "./components/SkinCard";
import ItemModal from "./components/ItemModal";
import { sampleItems } from "./data/sampleItems";
import { normalizeInventoryItem } from "./utils/normalizeInventoryItem";

function App() {
  const [rawItems, setRawItems] = useState(sampleItems);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [searchText, setSearchText] = useState("");
  const [sortOption, setSortOption] = useState("price-high");
  const [selectedRarity, setSelectedRarity] = useState("All");
  const [selectedExterior, setSelectedExterior] = useState("All");
  const [selectedItem, setSelectedItem] = useState(null);

  async function fetchInventory() {
    try {
      setIsLoading(true);
      setErrorMessage("");

      const response = await fetch("http://localhost:3001/api/inventory");

      if (!response.ok) {
        throw new Error("Inventory request failed");
      }

      const inventory = await response.json();
      setRawItems(inventory);
    } catch (error) {
      console.error(error);
      setErrorMessage("Could not load inventory from backend.");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    fetchInventory();
  }, []);

  const inventoryItems = rawItems.map(normalizeInventoryItem);

  const rarityOrder = [
    "Covert",
    "Classified",
    "Restricted",
    "Mil-Spec Grade",
    "Industrial Grade",
    "Consumer Grade",
  ];

  const exteriorOrder = [
    "Factory New",
    "Minimal Wear",
    "Field-Tested",
    "Well-Worn",
    "Battle-Scarred",
  ];

  const ownedRarities = new Set(inventoryItems.map((item) => item.rarity));
  const ownedExteriors = new Set(inventoryItems.map((item) => item.exterior));

  const rarityOptions = [
    "All",
    ...rarityOrder.filter((rarity) => ownedRarities.has(rarity)),
  ];

  const exteriorOptions = [
    "All",
    ...exteriorOrder.filter((exterior) => ownedExteriors.has(exterior)),
  ];

  function resetFilters() {
    setSearchText("");
    setSortOption("price-high");
    setSelectedRarity("All");
    setSelectedExterior("All");
  }

  const filteredItems = inventoryItems.filter((item) => {
    const fullName = `${item.weapon} ${item.skin} ${item.exterior}`;

    const matchesSearch = fullName
      .toLowerCase()
      .includes(searchText.toLowerCase());

    const matchesRarity =
      selectedRarity === "All" || item.rarity === selectedRarity;

    const matchesExterior =
      selectedExterior === "All" || item.exterior === selectedExterior;

    return matchesSearch && matchesRarity && matchesExterior;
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

        <button onClick={fetchInventory}>
          {isLoading ? "Refreshing..." : "Refresh Inventory"}
        </button>

        <button className="secondary-button" onClick={resetFilters}>
          Reset Filters
        </button>
      </section>

      {errorMessage && <p className="error-message">{errorMessage}</p>}

      <section className="combined-filter-panel">
        <p>Rarity and Condition Filter</p>

        <div className="filter-button-row">
          {rarityOptions.map((rarity) => (
            <button
              key={rarity}
              className={selectedRarity === rarity ? "active" : ""}
              onClick={() => setSelectedRarity(rarity)}
            >
              {rarity}
            </button>
          ))}
        </div>

        <div className="filter-button-row condition-row">
          {exteriorOptions.map((exterior) => (
            <button
              key={exterior}
              className={selectedExterior === exterior ? "active" : ""}
              onClick={() => setSelectedExterior(exterior)}
            >
              {exterior}
            </button>
          ))}
        </div>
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