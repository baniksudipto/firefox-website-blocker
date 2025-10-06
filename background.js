// Global variable to hold the list loaded from storage/config.json
let blockedSitesCache = [];


// Function to fetch the default list from config.json
async function getInitialDefaultList() {
    const configUrl = browser.runtime.getURL("config.json");
    try {
        const response = await fetch(configUrl);
        const config = await response.json();
        return config.default_blocked_urls || [];
    } catch (error) {
        console.error("Failed to load initial config.json:", error);
        return [];
    }
}

// Function to check storage and initialize the list
async function initializeBlockedSites() {
    try {
        const storedData = await browser.storage.local.get("blocked_urls");
        
        if (storedData.blocked_urls) {
            // Case 1: List already exists in storage (not the first run)
            blockedSitesCache = storedData.blocked_urls;
            console.log("Loaded blocked sites from storage.");
        } else {
            // Case 2: No list found in storage (first run)
            const defaultList = await getInitialDefaultList();
            
            // Save the default list to storage for future use
            await browser.storage.local.set({ "blocked_urls": defaultList });
            
            blockedSitesCache = defaultList;
            console.log("Initialized and saved default blocked sites from config.json.");
        }
    } catch (error) {
        console.error("FATAL ERROR in initialization:", error);
        // Fallback to an empty list on critical error
        blockedSitesCache = []; 
    }
}

// Start the initialization process when the script loads
initializeBlockedSites();


// --- Core Logic Functions (The blocking part) ---

// The check function now relies on the initialized cache
function isBlocked(url) {
  const hostname = new URL(url).hostname;
  return blockedSitesCache.some(site => hostname.includes(site));
}

// Handle the web request
function handleBeforeRequest(details) {
  // Check if the cache has been loaded before blocking (optional robustness check)
  if (blockedSitesCache.length === 0) {
      // Could log a warning or simply wait for the initialization to complete
      return {}; 
  }
    
  if (details.type === "main_frame" && isBlocked(details.url)) {
    console.log(`Blocking: ${details.url}`);
    
    // Redirect to your custom blocked page
    const redirectUrl = browser.runtime.getURL("blocked.html");

    return {
      redirectUrl: redirectUrl
    };
  }
}

// Listener for web requests
browser.webRequest.onBeforeRequest.addListener(
  handleBeforeRequest,
  { urls: ["<all_urls>"] },
  ["blocking"]
);

// Optional: Listen for changes in storage (for an options page)
browser.storage.onChanged.addListener((changes, area) => {
  if (area === "local" && changes.blocked_urls) {
    blockedSitesCache = changes.blocked_urls.newValue || [];
    console.log("Blocked sites list updated via storage change.");
  }
});