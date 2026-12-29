let inventory = [];

function findProductIndex(productName) {
  const searchKey = productName.toLowerCase();

  for (let i = 0; i < inventory.length; i++) {
    if (inventory[i].name === searchKey) {
      return i;
    }
  }

  return -1;
}

function addProduct(product) {
  const productName = product.name.toLowerCase();
  const productIndex = findProductIndex(productName);

  if (productIndex !== -1) {
    inventory[productIndex].quantity += product.quantity;
    console.log(`${productName} quantity updated`);
  } else {
    inventory.push({
      name: productName,
      quantity: product.quantity
    });
    console.log(`${productName} added to inventory`);
  }
}

function removeProduct(name, quantity) {
  const productName = name.toLowerCase();
  const productIndex = findProductIndex(productName);

  if (productIndex === -1) {
    console.log(`${productName} not found`);
    return;
  }

  const currentQuantity = inventory[productIndex].quantity;

  if (currentQuantity < quantity) {
    console.log(`Not enough ${productName} available, remaining pieces: ${currentQuantity}`);
    return;
  }

  const remainingQuantity = currentQuantity - quantity;

  if (remainingQuantity === 0) {
    inventory.splice(productIndex, 1);
  } else {
    inventory[productIndex].quantity = remainingQuantity;
  }

  console.log(`Remaining ${productName} pieces: ${remainingQuantity}`);
  return;
}