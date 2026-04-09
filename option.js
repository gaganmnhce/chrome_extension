document.addEventListener("DOMContentLoaded", () => {
  //   chrome.storage.sync.get(["geminiApiKey"], ({ geminiapikey }) => {
  chrome.storage.sync.get(["geminiApiKey"], ({ geminiApiKey }) => {
    if (geminiApiKey) {
      document.getElementById("api-key").value = geminiApiKey;
    }
  });

  document.getElementById("save-button").addEventListener("click", () => {
    const apiKey = document.getElementById("api-key").value.trim();
    if (!apiKey) return;
    chrome.storage.sync.set({ geminiApiKey: apiKey }, () => {
      document.getElementById("api-key").style.display = "block";
      alert("API key saved successfully!");
      //   setTimeout(() => {
      //     window.close();
      //   }, 1000);
    });
  });
});
