export function normalizeInventoryItem(rawItem) {
  const image =
    rawItem.image ??
    (rawItem.icon_url
      ? `https://community.cloudflare.steamstatic.com/economy/image/${rawItem.icon_url}`
      : "https://placehold.co/500x300/111827/ffffff?text=CS2+Skin");

  return {
    id: rawItem.id ?? rawItem.assetid ?? crypto.randomUUID(),

    weapon: rawItem.weapon ?? "Unknown Weapon",
    skin: rawItem.skin ?? "Unknown Skin",
    exterior: rawItem.exterior ?? "Unknown Exterior",
    rarity: rawItem.rarity ?? "Unknown",
    collection: rawItem.collection ?? "Unknown Collection",
    weaponType: rawItem.weaponType ?? "Unknown Type",

    float: rawItem.float ?? null,
    paintIndex: rawItem.paintIndex ?? null,
    paintSeed: rawItem.paintSeed ?? null,
    wearRange: rawItem.wearRange ?? "Unknown",

    tradable: rawItem.tradable ?? false,
    statTrak: rawItem.statTrak ?? false,
    souvenir: rawItem.souvenir ?? false,

    price: rawItem.price ?? 0,
    change: rawItem.change ?? 0,

    inspectLink: rawItem.inspectLink ?? "#",
    image,
  };
}