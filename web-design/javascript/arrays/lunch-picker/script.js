const lunches = [];

function addLunchToEnd(menu, item) {
  menu.push(item);
  console.log(`${item} added to the end of the lunch menu.`);
  return menu;
}

function addLunchToStart(menu, item) {
  menu.unshift(item);
  console.log(`${item} added to the start of the lunch menu.`);
  return menu;
}

function removeLastLunch(menu) {
  if (menu.length > 0) {
    console.log(`${menu.pop()} removed from the end of the lunch menu.`);
  } else {
    console.log("No lunches to remove.");
  }

  return menu;
}

function removeFirstLunch(menu) {
  if (menu.length > 0) {
    console.log(`${menu.shift()} removed from the start of the lunch menu.`);
  } else {
    console.log("No lunches to remove.");
  }

  return menu;
}

function getRandomLunch(menu) {
  if (menu.length > 0) {
    console.log(`Randomly selected lunch: ${menu[Math.floor(Math.random() * menu.length)]}`)
  } else {
    console.log("No lunches available.");
  }
}

function showLunchMenu(menu) {
  if (menu.length > 0) {
    console.log(`Menu items: ${menu.join(", ")}`)
  } else {
    console.log("The menu is empty.");
  } 
}
