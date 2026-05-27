const statusEl = document.getElementById("status")

async function getCurrentTab() {
  const [tab] = await chrome.tabs.query({
    active: true,
    currentWindow: true
  })

  return tab
}

async function sendAction(action) {
  const tab = await getCurrentTab()

  chrome.tabs.sendMessage(
    tab.id,
    { action },
    (response) => {
      if (response?.message) {
        statusEl.innerText = response.message
      }
    }
  )
}

document
  .getElementById("download-current")
  .addEventListener("click", () => {
    sendAction("downloadCurrent")
  })

document
  .getElementById("download-book")
  .addEventListener("click", () => {
    sendAction("downloadBook")
  })
  