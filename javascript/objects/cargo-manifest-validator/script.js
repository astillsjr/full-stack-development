function normalizeUnits(manifest) {
  return {
    containerId: manifest.containerId,
    destination: manifest.destination,
    weight: manifest.unit === "lb" ? manifest.weight * 0.45 : manifest.weight,
    unit: "kg",
    hazmat: manifest.hazmat
  };
}

function validateManifest(manifest) {
  const missing = {}

  if (Object.hasOwn(manifest, "containerId") === false) {
    missing.containerId = "Missing";
  } else if ((Number.isInteger(manifest.containerId) && manifest.containerId > 0) === false) {
    missing.containerId = "Invalid";
  }

  if (Object.hasOwn(manifest, "destination") === false) {
    missing.destination = "Missing";
  } else if (typeof manifest.destination !== "string" || manifest.destination.trim() === "") {
    missing.destination = "Invalid";
  }

  if (Object.hasOwn(manifest, "weight") === false) {
    missing.weight = "Missing";
  } else if ((Number.isInteger(manifest.weight) && manifest.weight > 0) === false) {
    missing.weight = "Invalid";
  }

  if (Object.hasOwn(manifest, "unit") === false) {
    missing.unit = "Missing";
  } else if (manifest.unit !== "lb" && manifest.unit !== "kg") {
    missing.unit = "Invalid";
  }

  if (Object.hasOwn(manifest, "hazmat") === false) {
    missing.hazmat = "Missing";
  } else if (typeof manifest.hazmat !== "boolean") {
    missing.hazmat = "Invalid";
  }

  return missing;
}

function processManifest(manifest) {
  const validation = validateManifest(manifest);
  if (Object.keys(validation).length === 0) {
    console.log(`Validation success: ${manifest.containerId}`);
    console.log(`Total weight: ${normalizeUnits(manifest).weight} kg`);
  } else {
    console.log(`Validation error: ${manifest.containerId}`);
    console.log(validation);
  }
}