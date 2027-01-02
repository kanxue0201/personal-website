// 构建时将 Markdown 纳入服务端 bundle，避免 Worker 运行时依赖本地文件系统。
const noteFiles = require.context('../content/notes', false, /\.md$/);

function parseFile(file, raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return null;

  const meta = {};
  for (const line of match[1].split(/\r?\n/)) {
    const at = line.indexOf(':');
    if (at > 0) meta[line.slice(0, at).trim()] = line.slice(at + 1).trim();
  }

  return {
    slug: file.replace(/\.md$/, ''),
    title: meta.title || file,
    date: meta.date || '',
    minutes: Number(meta.minutes || 5),
    status: meta.status || 'draft',
    summary: meta.summary || '',
    body: match[2].trim(),
  };
}

let cache = null;

export function getPosts() {
  if (cache) return cache;
  cache = noteFiles.keys()
    .filter((key) => /^\.\/[^/]+\.md$/.test(key))
    .map((key) => parseFile(key.slice(2), noteFiles(key)))
    .filter(Boolean)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
  return cache;
}

export function getPost(slug) {
  return getPosts().find((p) => p.slug === slug) || null;
}

export function getPostsMeta() {
  return getPosts().map(({ body, ...rest }) => rest);
}
