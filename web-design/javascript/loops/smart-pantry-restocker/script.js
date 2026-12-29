const pantry = [
  { sku: "A10", name: "Tomatoes", qty: 4, expires: "2027-01-01", zone: "fridge" },
  { sku: "D43", name: "Pineapples", qty: 2, expires: "2020-01-01", zone: "general" }
];

const rawData = [
  "A10|Tomatoes|5|2027-01-01",
  "B21|Bananas|10|2027-01-01",
  "C32|Eggs|3|2027-01-01|fridge",
  "C32|Eggs|3|2027-01-01",
  "D43|Pineapples|0|2027-01-01",
  "E54|Peppers|-1|2027-01-01|fridge"
];

function parseShipment(rawData) {
  const formattedData = [];
  const processedSkus = [];
  
  for (const entry of rawData) {
    const props = entry.split("|");

    if (!processedSkus.includes(props[0])) {
      formattedData.push({
        sku: props[0],
        name: props[1],
        qty: +props[2],
        expires: props[3],
        zone: props[4] ? props[4] : "general"
      });
      processedSkus.push(props[0]);
    }
  }

  return formattedData;
}

function planRestock(pantry, shipment) {
  const existingSkus = [];

  for (const item of pantry) {
    existingSkus.push(item.sku);
  }

  const actions = [];

  for (const item of shipment) {
    if (item.qty <= 0) {
      actions.push({ type: "discard", item });
    } else if (existingSkus.includes(item.sku)) {
      actions.push({ type: "restock", item });
    } else {
      actions.push({ type: "donate", item });
    }
  }

  return actions;
}

function groupByZone(actions) {
  const groups = {};

  for (const action of actions) {
    const zoneKey = action.item.zone;
    if (!Object.hasOwn(groups, zoneKey)) {
      groups[zoneKey] = [];
    }
    groups[zoneKey].push(action);
  }

  return groups;
}

function clonePantry(pantry) {
  const clone = [];

  for (const item of pantry) {
    clone.push({
      sku: item.sku,
      name: item.name,
      qty: item.qty,
      expires: item.expires,
      zone: item.zone
    });
  }

  return clone;
}

const shipment = parseShipment(rawData);
const actions = planRestock(pantry, shipment);
const groups = groupByZone(actions);

console.log(groups);