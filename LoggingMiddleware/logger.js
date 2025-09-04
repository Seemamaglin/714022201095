const logs = [];

export function log(message, level = "info") {
  const entry = { message, level, timestamp: new Date().toISOString() };
  logs.push(entry);
  localStorage.setItem("logs", JSON.stringify(logs));
}

export function getLogs() {
  return JSON.parse(localStorage.getItem("logs")) || [];
}
