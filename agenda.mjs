const origin = 'https://www.infinitodelicias.com'

async function listings(path) {
  const response = await fetch(origin + path, {signal: AbortSignal.timeout(6000)})
  if (!response.ok) return {}
  const links = {}
  for (const [, href, body] of (await response.text()).matchAll(/<a\b[^>]*href="(\/es\/agenda\/[a-z0-9-]*sapere[a-z0-9-]*)"[^>]*>([\s\S]*?)<\/a>/g)) {
    const date = body.match(/\b(\d\d)\.(\d\d)\.(?:20)?(\d\d)\b/)
    if (date) links[`20${date[3]}-${date[2]}-${date[1]}`] = origin + href
  }
  return links
}

const pages = await Promise.all(['/es/programa/sapere', '/es/agenda'].map(path => listings(path).catch(() => ({}))))
console.log(JSON.stringify(Object.assign({}, ...pages)))
