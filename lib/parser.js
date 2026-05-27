export function extractTitle(doc = document) {
  return (
    doc.querySelector("h1")?.innerText ||
    "未知标题"
  )
}

export function extractContent(doc = document) {
  const selectors = [
    ".muye-reader-content",
    ".reader-content",
    ".content"
  ]

  for (const selector of selectors) {
    const el = doc.querySelector(selector)

    if (el) {
      return el.innerText.trim()
    }
  }

  return ""
}

export function extractChapterLinks(doc = document) {
  const links = [...doc.querySelectorAll("a")]

  return links
    .map(link => link.href)
    .filter(link => link.includes("/reader/"))
}
