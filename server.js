async function fetchLiveUpdates() {
  try {
    const res = await fetch("/api/live-scores");
    const data = await res.json();
    if (data.matches && data.matches.length > 0) {
      matches = data.matches;
      renderScores();
    }
    document.getElementById("lastUpdated").textContent = `Synced: ${new Date().toLocaleTimeString()}`;
  } catch (err) {
    console.error("Failed to sync scores:", err);
  }
}

fetchLiveUpdates(); // Load immediately when page opens
setInterval(fetchLiveUpdates, 15000); // Check your local server every 15s
