function parseMarketHashName(marketHashName = "") {
  const exteriorMatch = marketHashName.match(/\(([^)]+)\)$/);
  const exterior = exteriorMatch ? exteriorMatch[1] : "Unknown Exterior";

  const nameWithoutExterior = marketHashName.replace(/\s\([^)]+\)$/, "");
  const [weapon = "Unknown Weapon", skin = "Unknown Skin"] =
    nameWithoutExterior.split(" | ");

  return {
    weapon,
    skin,
    exterior,
  };
}

function getTagValue(tags = [], category) {
  const tag = tags.find((itemTag) => itemTag.category === category);
  return tag?.localized_tag_name ?? null;
}

function getInspectLink(actions = []) {
  const inspectAction = actions.find((action) =>
    action.link?.includes("csgo_econ_action_preview"),
  );

  return inspectAction?.link ?? "#";
}

export function normalizeInventoryItem(rawItem) {
  const parsedName = parseMarketHashName(
    rawItem.market_hash_name ?? rawItem.market_name ?? "",
  );

  const image =
    rawItem.image ??
    (rawItem.icon_url
      ? `https://community.cloudflare.steamstatic.com/economy/image/${rawItem.icon_url}`
      : "https://placehold.co/500x300/111827/ffffff?text=CS2+Skin");

  return {
    id: rawItem.id ?? rawItem.assetid ?? crypto.randomUUID(),

    weapon: rawItem.weapon ?? parsedName.weapon,
    skin: rawItem.skin ?? parsedName.skin,
    exterior: rawItem.exterior ?? parsedName.exterior,
    rarity: rawItem.rarity ?? getTagValue(rawItem.tags, "Rarity") ?? "Unknown",
    collection:
      rawItem.collection ??
      getTagValue(rawItem.tags, "Collection") ??
      "Unknown Collection",
    weaponType:
      rawItem.weaponType ?? getTagValue(rawItem.tags, "Type") ?? "Unknown Type",

    float: rawItem.float ?? null,
    paintIndex: rawItem.paintIndex ?? null,
    paintSeed: rawItem.paintSeed ?? null,
    wearRange: rawItem.wearRange ?? "Unknown",

    tradable: rawItem.tradable === 1 || rawItem.tradable === true,
    marketable: rawItem.marketable === 1 || rawItem.marketable === true,
    statTrak: rawItem.statTrak ?? rawItem.market_hash_name?.includes("StatTrak™") ?? false,
    souvenir: rawItem.souvenir ?? rawItem.market_hash_name?.includes("Souvenir") ?? false,

    price: rawItem.price ?? 0,
    change: rawItem.change ?? 0,

    inspectLink: rawItem.inspectLink ?? getInspectLink(rawItem.actions),
    image,
  };
}