let logs_1 = [
  "INFO: Server started on port 3000",
  "DEBUG: user=admin token=abc123 connected",
  "WARN: High memory usage detected at 87%"
];

let logs_2 = [
  "FATAL: System overload detected, shutting down",
  "DEBUG: token=def456$ refreshed for session",
  "ERROR: Null pointer exception in module auth"
];

let logs_3 = [
  "ERROR: Failed to connect to db, retry=3",
  "DEBUG: api_key=XYZ789 used in request",
  "/INFO: Cache cleared successfully",
  "WARN: Disk usage at 92%, threshold=90%",
  "/INFO: Disk usage stabilized"
];

function sanitizeLog(entry, disallowedCharacters) {
  const sanitizedLog = entry.split("");
  
  for (let i = 0; i < sanitizedLog.length; i++) {
    if (disallowedCharacters.includes(sanitizedLog[i])) {
      sanitizedLog[i] = "#";
    }
  }
  return sanitizedLog.join("");
}

function cleanLogs(logs, disallowedCharacters) {
  let sanitizedCount = 0;
  let informationalCount = 0;

  for (let i = 0; i < logs.length; i++) {
    const log = logs[i];

    if (log.includes("$")) {
      return "Sanitizing stopped. Failure Reason: Fatal character occurred."
    } else if (log[0] === "/") {
      informationalCount++;
    } else {
      logs[i] = sanitizeLog(log, disallowedCharacters);
      sanitizedCount++;
    }
  }
  return `Total Entry Count: ${logs.length}. Sanitized Entry Count: ${sanitizedCount}. Informational Entry Count: ${informationalCount}. Finished sanitizing logs.`
}