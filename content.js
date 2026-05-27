function downloadTXT(filename, content) {

  const doc = new DOMParser()
    .parseFromString(html, "text/html")

  return {
    title: getTitle(doc),
    content: getContent(doc)
  }
}

async function downloadCurrentChapter() {
  const title = getTitle()
  const content = getContent()

  const text = `${title}\n\n${content}`

  downloadTXT(`${title}.txt`, text)
}

async function downloadBook() {
  const links = getChapterLinks()

  if (!links.length) {
    alert("未找到章节")
    return
  }

  let book = ""

  for (let i = 0; i < links.length; i++) {
    const link = links[i]

    try {
      const chapter = await fetchChapter(link)

      book += `${chapter.title}\n\n`
      book += `${chapter.content}\n\n\n`

      console.log(`已下载 ${i + 1}/${links.length}`)
    } catch (err) {
      console.error("章节下载失败", err)
    }
  }

  const bookTitle = getTitle()

  downloadTXT(`${bookTitle}.txt`, book)
}

chrome.runtime.onMessage.addListener(
  async (request, sender, sendResponse) => {
    if (request.action === "downloadCurrent") {
      await downloadCurrentChapter()

      sendResponse({
        message: "当前章节下载完成"
      })
    }

    if (request.action === "downloadBook") {
      sendResponse({
        message: "开始下载整本小说..."
      })

      await downloadBook()
    }

    return true
  }
)