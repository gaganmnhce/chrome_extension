// document.getElementById("summarize-btn").addEventListener("click", () => {
//   console.log("Summarize button clicked");

//   result.textContent = "Summarizing...";

//   chrome.tabs.query({ active: true, currentWindow: true }, ([tabs]) => {
//     chrome.tabs.sendMessage(
//       tabs.id,
//       { type: "GET_ARTICLE_TEXT" },
//       ({ text }) => {
//         result.textContent = text
//           ? text.slice(0, 500) + "..."
//           : "No article text found.";
//       },
//     );
//   });
// });

const result = document.getElementById("result");
const summarizeBtn = document.getElementById("summarize-btn").value;

document.getElementById("summarize-btn").addEventListener("click", () => {
  console.log("Summarize button clicked");

  result.textContent = "Summarizing...";

  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const tab = tabs[0];

    chrome.tabs.sendMessage(
      tab.id,
      { type: "GET_ARTICLE_TEXT" },
      (response) => {
        if (chrome.runtime.lastError) {
          result.textContent = "Content script not found on this page.";
          return;
        }

        if (response && response.text) {
          result.textContent = response.text.slice(0, 500) + "...";
        } else {
          result.textContent = "No article text found.";
        }
      },
    );
  });
});
