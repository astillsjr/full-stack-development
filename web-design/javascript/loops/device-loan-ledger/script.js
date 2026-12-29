const equipmentLedger = {
  "1": { type: "PC", status: "CheckedOut", borrower: { name: "John Smith", email: "john@acme.org" }, dueDate: "11/30/2025" },
  "2": { type: "Laptop", status: "CheckedIn", borrower: { name: "", email: "" }, dueDate: "" },
  "3": { type: "Laptop", status: "CheckedOut", borrower: { name: "Jane Doe", email: "jane@acme.org" }, dueDate: "10/31/2025" },
  "4": { type: "iPad", status: "CheckedIn", borrower: { name: "", email: "" }, dueDate: "" }
};

function serializeLedger(ledger) {
  return JSON.stringify(ledger);
}

function loadLedger(json) {
  return JSON.parse(json);
}

function checkoutDevice(ledger, assetTag, borrower) {
  const device = ledger[assetTag];

  if (!device) {
    return { 
      ledger, 
      message: `Checkout Failed: no device found with asset tag "${assetTag}".` 
    };
  }

  if (device.status === "CheckedOut") {
    const currentHolder = device.borrower?.name
      ? ` to ${device.borrower.name}`
      : "";
    return {
      ledger,
      message: `Checkout Failed: "${assetTag}" is already checked out${currentHolder}.`
    };
  }
  
  const updatedLedger = loadLedger(serializeLedger(ledger));
  updatedLedger[assetTag].borrower = borrower;
  updatedLedger[assetTag].status = "CheckedOut";
  
  return { 
    ledger: updatedLedger, 
    message: `Checkout Confirmed: "${assetTag}" checked out to ${borrower.name}.` };
}

function checkinDevice(ledger, assetTag) {
  const device = ledger[assetTag];

  if (!device) {
    return { 
      ledger, 
      message: `Check-in Failed: no device found with asset tag "${assetTag}".` 
    };
  }

  const updatedLedger = loadLedger(serializeLedger(ledger));
  updatedLedger[assetTag].borrower = { name: "", email: "" };
  updatedLedger[assetTag].dueDate = "";
  updatedLedger[assetTag].status = "CheckedIn";
  
  return {
    ledger: updatedLedger,
    message: `Check-in Confirmed: "${assetTag}" returned by ${device.borrower.name}.`
  };
}

function normalizeDate(date) {
  const [month, day, year] = date.split("/");
  return { month: +month, day: +day, year: +year };
}

function dateIsBefore(date1, date2) {
  if (date1.year < date2.year) return true;
  if (date1.year > date2.year) return false;

  if (date1.month < date2.month) return true;
  if (date1.month > date2.month) return false;

  if (date1.day < date2.day) return true;
  return false;
}

function listOverdueDevices(ledger, today) {
  const overdue = [];
  const normalizedToday = normalizeDate(today);

  for (const assetTag in ledger) {
    const device = ledger[assetTag];
    if (device.status === "CheckedOut") {
      const normalizedDueDate = normalizeDate(device.dueDate)

      if (dateIsBefore(normalizedDueDate, normalizedToday)) {
        overdue.push(device);
      }
    }
  }

  for (let i = 0; i < overdue.length - 1; i++) {
    for (let j = 0; j < overdue.length - 1 - i; j++) {
      const date1 = normalizeDate(overdue[j].dueDate);
      const date2 = normalizeDate(overdue[j + 1].dueDate);
      if (dateIsBefore(date2, date1)) {
        const temp = overdue[j];
        overdue[j] = overdue[j + 1];
        overdue[j + 1] = temp;
      }
    }
  }

  return overdue;
}
