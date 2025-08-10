// Sends tab info to the background script whenever the page is loaded or becomes active

(function () {
    const pageInfo = {
      title: document.title,
      url: window.location.href,
      domain: window.location.hostname
    };
  
    chrome.runtime.sendMessage({ type: "PAGE_INFO", data: pageInfo });
  })();
  