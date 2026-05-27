export async function fetchChapter(url) {
  const html = await fetch(url).then(r => r.text())

  const doc = new DOMParser()
    .parseFromString(html, "text/html")

  const title =
    doc.querySelector("h1")?.innerText ||
    "未知章节"

  const content =
    doc.querySelector(".muye-reader-content")
      ?.innerText || ""

  return {
    title,
    content
  }
}
