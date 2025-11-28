const PREFIX = "https://archive.is/";

// 1. Create the Context Menu Item when the extension is installed
chrome.runtime.onInstalled.addListener(() => {
    chrome.contextMenus.create({
      id: "open-with-prefix",
      title: "Open with Prefix",
      contexts: ["page", "link"] // Works on background AND specific links
    });
});

// 2. Handle the Right-Click (Context Menu) Action
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "open-with-prefix") {

    const urlToOpen = info.linkUrl || tab.url;
    openUrl(urlToOpen);
  }
});

// 3. Handle the Toolbar Icon Click (Keep this if you want both)
chrome.action.onClicked.addListener((tab) => {
  openUrl(tab.url);
});

// Helper function to handle the logic in one place
function openUrl(originalUrl) {
  if (originalUrl) {
    // Logic to construct the URL
    // Removing https:// if your prefix assumes it shouldn't be there
    // const cleanUrl = originalUrl.replace(/^https?:\/\//, ''); 
    
    const targetUrl = PREFIX + originalUrl;
    chrome.tabs.create({ url: targetUrl });
  }
}