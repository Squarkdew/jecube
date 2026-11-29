export function getSectionId(title) {
  const m = title.match(/^(\d+)\./)
  return `section-${m ? m[1] : title.toLowerCase().replace(/\s+/g, '-')}`
}

// Делим markdown: всё до первого "## " (шапка с датой) и сами разделы
export function splitDocument(md) {
  const clean = md.replace(/^# .*\r?\n/, '')
  const i = clean.search(/^## /m)
  return i === -1
    ? { intro: clean, body: '' }
    : { intro: clean.slice(0, i), body: clean.slice(i) }
}

export function getToc(md) {
  return md
    .split(/\r?\n/)
    .filter((l) => l.startsWith('## '))
    .map((l) => {
      const title = l.slice(3).trim()
      return { id: getSectionId(title), title }
    })
}
