let activeTab = null;
let startTime = null;

chrome.tabs.onActivated.addListener(async (activeInfo) => {
  const tab = await chrome.tabs.get(activeInfo.tabId);
  handleTabChange(tab);
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (tab.active && changeInfo.status === "complete") {
    handleTabChange(tab);
  }
});

chrome.windows.onFocusChanged.addListener((windowId) => {
  if (windowId === chrome.windows.WINDOW_ID_NONE) {
    saveTime();
    activeTab = null;
    startTime = null;
  } else {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      handleTabChange(tabs[0]);
    });
  }
});

function handleTabChange(tab) {
  saveTime();
  activeTab = tab;
  startTime = new Date().getTime();
}

function saveTime() {
  if (activeTab && startTime) {
    const domain = new URL(activeTab.url).hostname;
    const endTime = new Date().getTime();
    const timeSpent = (endTime - startTime) / 1000;

    chrome.storage.local.get(["tracking"], (data) => {
      const tracking = data.tracking || {};
      tracking[domain] = (tracking[domain] || 0) + timeSpent;
      chrome.storage.local.set({ tracking });
    });
  }
}
