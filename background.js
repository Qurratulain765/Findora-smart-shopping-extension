// background.js

chrome.runtime.onInstalled.addListener(() => {
    chrome.contextMenus.create({
      id: "reverse-search",
      title: "Find Similar Product (Image Search)",
      contexts: ["image"]
    });
  });
  
  chrome.contextMenus.onClicked.addListener((info) => {
    if (info.menuItemId === "reverse-search") {
      const srcUrl = info.srcUrl || "";
  
      // Open results page with image source
      const resultsPage = chrome.runtime.getURL(`results.html?src=${encodeURIComponent(srcUrl)}`);
      chrome.tabs.create({ url: resultsPage });
    }
  });
  