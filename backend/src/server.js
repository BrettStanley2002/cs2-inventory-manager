const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const sampleInventory = [
  {
    id: "backend-1",
    weapon: "M4A1-S",
    skin: "Printstream",
    exterior: "Factory New",
    rarity: "Covert",
    collection: "The Recoil Collection",
    weaponType: "Rifle",
    float: 0.0312,
    paintIndex: 984,
    paintSeed: 742,
    wearRange: "0.00 - 0.80",
    tradable: true,
    statTrak: false,
    souvenir: false,
    price: 420.00,
    change: 8.4,
    inspectLink: "#",
    image: "https://placehold.co/500x300/111827/ffffff?text=M4A1-S+Printstream",
  },
  {
    id: "backend-2",
    weapon: "AK-47",
    skin: "Redline",
    exterior: "Field-Tested",
    rarity: "Classified",
    collection: "The Phoenix Collection",
    weaponType: "Rifle",
    float: 0.2177,
    paintIndex: 282,
    paintSeed: 193,
    wearRange: "0.10 - 0.70",
    tradable: true,
    statTrak: true,
    souvenir: false,
    price: 48.91,
    change: -2.1,
    inspectLink: "#",
    image: "https://placehold.co/500x300/111827/ffffff?text=AK-47+Redline",
  },
];

app.get("/", (request, response) => {
  response.json({
    message: "CS2 Inventory Manager backend is running",
  });
});

app.get("/api/inventory", (request, response) => {
  response.json(sampleInventory);
});

app.listen(PORT, () => {
  console.log(`Backend server running at http://localhost:${PORT}`);
});