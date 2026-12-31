// 新增 / 编辑学习笔记：交互式写 frontmatter、打开编辑器写正文、按中文字数估阅读时间、可选提交推送。
// 用法：
//   pnpm note                          交互询问标题、slug、摘要
//   pnpm note "标题"                   直接带标题
//   pnpm note edit <slug>              编辑已有笔记，保存后询问提交推送
//   pnpm note edit <slug> --editor "code -w"   临时换编辑器
//   pnpm note --dry-run                只打印将生成的内容和命令，不写文件不提交
// 编辑器优先级：--editor > 环境变量 EDITOR > 环境变量 VISUAL > Windows 的 notepad / 其他平台的 vi。
// 提交规则：只有明确输入 y / yes 才执行 git add/commit/push；回车、EOF、其它输入一律不提交。
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { createInterface } from 'node:readline/promises';
import { fileURLToPath } from 'node:url';

export const NOTES_DIR = path.join(process.cwd(), 'content', 'notes');
export const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const WORDS_PER_MINUTE = 300;
// 站点只把 status === 'draft' 当「筹备中」，其它取值都按已发布展示（见 components/Writing.jsx）
export const STATUS_PUBLISHED = 'published';
export const DEFAULT_EDITOR = process.platform === 'win32' ? 'notepad' : 'vi';
export const NEW_NOTE_BODY = [
  '## 起因',
  '',
  '（在这里写正文。保存并关闭编辑器后，minutes 会按正文字数自动更新）',
  '',
  '## 结论',
  '',
  '（写完了，把这两段提示替换掉）',
  '',
].join('\n');

// 异步启动的编辑器：命令可能马上返回，而文件还没保存，所以必须等用户按回车
const ASYNC_EDITORS = new Set(['code', 'code-insiders', 'codium', 'subl', 'sublime_text', 'atom', 'zed', 'fleet', 'idea', 'idea64', 'webstorm', 'webstorm64', 'pycharm', 'pycharm64', 'goland', 'goland64', 'clion', 'clion64', 'rider', 'rider64', 'phpstorm', 'phpstorm64', 'datagrip', 'datagrip64']);

// ---------- 纯函数：不碰文件系统，可单测 ----------

export function formatSlugStamp(date = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}-${pad(date.getHours())}${pad(date.getMinutes())}`;
}

export function autoSlug(date = new Date()) {
  return `note-${formatSlugStamp(date)}`;
}

export function formatDate(date = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function validateSlug(slug) {
  if (typeof slug !== 'string' || slug.length === 0) return { ok: false, reason: 'slug 不能为空' };
  if (!SLUG_RE.test(slug)) return { ok: false, reason: 'slug 只能包含小写字母、数字和连字符（不能有空格、大写、中文，连字符不能在首尾或连续）' };
  return { ok: true };
}

// 正文里的中文字符数（统计 CJK 统一表意文字，标点和英文不算；行内代码/代码块里的不算）
export function countChineseChars(body) {
  if (typeof body !== 'string' || body.length === 0) return 0;
  const plain = body
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`[^`\n]*`/g, '');
  return (plain.match(/[\u3400-\u4dbf\u4e00-\u9fff]/g) || []).length;
}

// 约 300 字 / 分钟，向上取整，至少 1 分钟
export function estimateMinutes(body, wordsPerMinute = WORDS_PER_MINUTE) {
  const chars = countChineseChars(body);
  return Math.max(1, Math.ceil(chars / wordsPerMinute));
}

// 单行字段：压掉换行，防止 title / summary 把 frontmatter 撑破
export function escapeInline(value) {
  return String(value ?? '').replace(/[\r\n]+/g, ' ').trim();
}

export function normalizeTitle(title) {
  return escapeInline(title);
}

// 字段顺序和取值与 content/notes 下现有笔记一致；写成「键: 值」的单行形式，lib/notes.js 按第一个冒号解析
export function renderFrontmatter(meta) {
  const minutes = Number(meta.minutes);
  return [
    '---',
    `title: ${escapeInline(meta.title)}`,
    `date: ${escapeInline(meta.date)}`,
    `minutes: ${Number.isFinite(minutes) && minutes > 0 ? Math.floor(minutes) : 1}`,
    `status: ${escapeInline(meta.status || STATUS_PUBLISHED)}`,
    `summary: ${escapeInline(meta.summary || '')}`,
    '---',
  ].join('\n');
}

export function renderNote(meta, body) {
  return `${renderFrontmatter(meta)}\n\n${String(body).replace(/^\r?\n+/, '').trimEnd()}\n`;
}

// 解析规则和 lib/notes.js 的 parseFile 保持一致：按行取第一个冒号，值 trim
export function parseNote(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return null;
  const meta = {};
  for (const line of match[1].split(/\r?\n/)) {
    const at = line.indexOf(':');
    if (at > 0) meta[line.slice(0, at).trim()] = line.slice(at + 1).trim();
  }
  return {
    title: meta.title || '',
    date: meta.date || '',
    minutes: Number(meta.minutes || 5),
    status: meta.status || 'draft',
    summary: meta.summary || '',
    body: match[2],
  };
}

export function renderCommitMessage(kind, title) {
  return kind === 'edit' ? `notes: update ${escapeInline(title)}` : `notes: ${escapeInline(title)}`;
}

export function buildNewNote(input, now = new Date()) {
  const slug = input.slug;
  const meta = {
    title: normalizeTitle(input.title),
    date: input.date || formatDate(now),
    minutes: input.minutes || estimateMinutes(NEW_NOTE_BODY),
    status: input.status || STATUS_PUBLISHED,
    summary: escapeInline(input.summary || ''),
  };
  return {
    slug,
    path: path.join(input.notesDir || NOTES_DIR, `${slug}.md`),
    meta,
    content: renderNote(meta, NEW_NOTE_BODY),
  };
}

// 只替换 frontmatter 里的 minutes 那一行，保留用户手动写的其它字段和换行风格；没有 minutes 就补在末尾
export function updateMinutesInRaw(raw, minutes) {
  const match = raw.match(/^(---\r?\n)([\s\S]*?)(\r?\n---\r?\n?)/);
  if (!match) return null;
  const eol = match[1].endsWith('\r\n') ? '\r\n' : '\n';
  const lines = match[2].split(/\r?\n/);
  const at = lines.findIndex((line) => {
    const colon = line.indexOf(':');
    return colon > 0 && line.slice(0, colon).trim() === 'minutes';
  });
  if (at >= 0) lines[at] = `minutes: ${minutes}`;
  else lines.push(`minutes: ${minutes}`);
  return match[1] + lines.join(eol) + match[3] + raw.slice(match[0].length);
}

// ---------- 编辑器命令 ----------

// 简单切开 "code -w" 或带引号的路径：支持单双引号
export function splitCommand(template) {
  const parts = [];
  let current = '';
  let quote = '';
  let has = false;
  for (const ch of String(template || '').trim()) {
    if (quote) {
      if (ch === quote) quote = '';
      else current += ch;
    } else if (ch === '"' || ch === "'") {
      quote = ch;
      has = true;
    } else if (/\s/.test(ch)) {
      if (has || current) parts.push(current);
      current = '';
      has = false;
    } else {
      current += ch;
      has = true;
    }
  }
  if (has || current) parts.push(current);
  return parts;
}

export function resolveEditor(env = process.env, override = '', platform = process.platform) {
  const fallback = platform === 'win32' ? 'notepad' : 'vi';
  const raw = String(override || env.EDITOR || env.VISUAL || '').trim();
  const parts = splitCommand(raw);
  if (!parts.length) return { command: fallback, args: [], fromEnv: false };
  return { command: parts[0], args: parts.slice(1), fromEnv: true };
}

export function editorBaseName(command) {
  return String(command || '').replace(/\\/g, '/').split('/').pop().replace(/\.(exe|cmd|bat|ps1)$/i, '').toLowerCase();
}

export function isAsyncEditor(command, args = []) {
  const hasWait = args.some((a) => a === '-w' || a === '-W' || a === '--wait' || a === '-wait');
  return ASYNC_EDITORS.has(editorBaseName(command)) && !hasWait;
}

// Windows 上 spawnSync 不会自动找 .cmd（如 code.cmd），裸命令名一律交给 shell；
// 明确写出的 .exe 绝对路径直接 spawn，中文路径更稳
export function needsShell(command, platform = process.platform) {
  if (platform !== 'win32') return false;
  const clean = command.replace(/^"|"$/g, '');
  const isExplicitExe = /^[a-zA-Z]:[\\/]/.test(clean) && /\.exe$/i.test(clean);
  return !isExplicitExe;
}

// ---------- 交互 ----------

// 管道输入（冒烟测试、echo | pnpm note）会一次性冲进来：readline 在第一个 question 之前就可能读到并丢掉后面的行。
// 所以自己按行缓冲：能答就立刻答，答不了就等到下一行或输入结束。
function createPrompter() {
  const rl = createInterface({ input: process.stdin, crlfDelay: Infinity });
  const lines = [];
  const waiters = [];
  let inputClosed = false;
  let interrupted = false;
  // 关键：构造 prompter 那一刻起就把 stdin 里已经到达的行全部读进队列。
  // 管道输入（echo 方式）在 Node 启动期间就已一次性灌入，readline 若等第一次 ask 才去读，中间行会丢。
  rl.on('line', (line) => {
    if (waiters.length) waiters.shift()(line);
    else lines.push(line);
  });
  rl.on('close', () => {
    inputClosed = true;
    while (waiters.length) waiters.shift()(null);
  });
  rl.on('SIGINT', () => {
    interrupted = true;
    console.log('\n已取消。已经写进文件的内容会保留。');
    rl.close();
    process.exitCode = 130;
  });
  const readLine = (question) => {
    if (process.stdout.isTTY) process.stdout.write(question);
    if (lines.length) return Promise.resolve(lines.shift());
    if (inputClosed) return Promise.resolve(null);
    return new Promise((resolve) => waiters.push(resolve));
  };
  return {
    async ask(question) {
      const answer = await readLine(question);
      return answer === null ? '' : answer.trim();
    },
    async wait(question) {
      await readLine(question);
    },
    get interrupted() { return interrupted; },
    get inputClosed() { return inputClosed && lines.length === 0; },
    close() { rl.close(); },
  };
}
function noteFile(slug) {
  return path.join(NOTES_DIR, `${slug}.md`);
}

function isNoteTaken(slug) {
  return fs.existsSync(noteFile(slug));
}

async function askTitle(prompter, cliTitle) {
  if (cliTitle !== undefined) {
    const title = normalizeTitle(cliTitle);
    if (!title) {
      console.error('标题不能为空。用法：pnpm note "标题"');
      process.exitCode = 1;
      return null;
    }
    return title;
  }
  for (;;) {
    const answer = normalizeTitle(await prompter.ask('标题（必填）：'));
    if (answer) return answer;
    if (prompter.interrupted || prompter.inputClosed) {
      console.error('没有输入标题，已取消。');
      process.exitCode = 1;
      return null;
    }
    console.log('标题不能为空，请重新输入。');
  }
}

async function askSlug(prompter, now) {
  const hint = autoSlug(now);
  for (;;) {
    const answer = await prompter.ask(`英文 slug（可留空，自动生成 ${hint}）：`);
    const slug = answer || hint;
    const check = validateSlug(slug);
    if (!check.ok) {
      console.log(`${check.reason}，请重新输入（例如 my-first-note）。`);
      continue;
    }
    if (isNoteTaken(slug)) {
      console.log(`content/notes/${slug}.md 已存在，请换一个 slug。`);
      continue;
    }
    return slug;
  }
}

async function askSummary(prompter) {
  return escapeInline(await prompter.ask('一句话摘要 summary（可留空）：'));
}

// ---------- 编辑器 ----------
// 带空格的参数用双引号包起来（Windows cmd 风格）；给 shell 模式拼命令行用
function quoteShellArg(value) {
  const s = String(value);
  return /\s/.test(s) || s === '' ? `"${s}"` : s;
}


function openEditor(filePath, editor) {
  const label = [editor.command, ...editor.args].join(' ');
  console.log(`正在用 ${label} 打开 ${path.relative(process.cwd(), filePath) || filePath} ...`);
  const useShell = needsShell(editor.command);
  const command = useShell ? [editor.command, ...editor.args, filePath].map(quoteShellArg).join(' ') : editor.command;
  const args = useShell ? [] : [...editor.args, filePath];
  const result = spawnSync(command, args, {
    stdio: 'inherit',
    shell: useShell,
  });
  if (result.error) return { ok: false, detail: result.error.message };
  if (typeof result.status === 'number' && result.status !== 0) return { ok: false, detail: `${editor.command} 以退出码 ${result.status} 结束` };
  return { ok: true };
}

// ---------- git ----------

function run(cmd, args) {
  const result = spawnSync(cmd, args, { stdio: 'pipe', encoding: 'utf8' });
  if (result.error) return { ok: false, detail: result.error.message };
  const text = [result.stdout, result.stderr].filter(Boolean).join('').trim();
  if (result.status !== 0) return { ok: false, detail: text || `退出码 ${result.status}` };
  return { ok: true, detail: text };
}

export function buildGitSteps({ kind, title, slug, changed }) {
  const steps = [];
  if (!changed) return steps;
  const message = renderCommitMessage(kind, title);
  const rel = `content/notes/${slug}.md`;
  steps.push({ label: `git add ${rel}`, cmd: 'git', args: ['add', '--', rel] });
  steps.push({ label: `git commit -m "${message}"`, cmd: 'git', args: ['commit', '-m', message, '--', rel] });
  steps.push({ label: 'git push', cmd: 'git', args: ['push'] });
  return steps;
}

function manualSteps({ kind, title, slug, changed }) {
  const rel = `content/notes/${slug}.md`;
  const lines = [`  git add ${rel}`];
  if (changed) {
    lines.push(`  git commit -m "${renderCommitMessage(kind, title)}" -- ${rel}`);
    lines.push('  git push');
  }
  return lines;
}

function gitCommitAndPush({ kind, title, slug, changed }) {
  const steps = buildGitSteps({ kind, title, slug, changed });
  for (let i = 0; i < steps.length; i += 1) {
    const step = steps[i];
    let result = run(step.cmd, step.args);
    // 当前分支还没有上游时 push 会失败：用 git push -u origin <分支> 再试一次
    if (!result.ok && step.cmd === 'git' && step.args[0] === 'push' && /no upstream branch|no configured push destination/i.test(result.detail)) {
      const branch = run('git', ['rev-parse', '--abbrev-ref', 'HEAD']);
      const name = branch.ok ? branch.detail.trim() : '';
      if (name && name !== 'HEAD') {
        console.log(`当前分支 ${name} 还没有上游，改用 git push -u origin ${name}`);
        const retry = run('git', ['push', '-u', 'origin', name]);
        result = retry.ok ? { ok: true, detail: retry.detail } : { ok: false, detail: `${result.detail}\n${retry.detail}` };
      }
    }
    process.stdout.write(`$ ${step.label}\n`);
    if (!result.ok) {
      console.error(`\n✗ 失败：${step.label}`);
      console.error(String(result.detail).split('\n').filter(Boolean).slice(0, 8).map((l) => `  ${l}`).join('\n'));
      console.error('\n文件已保留，没有丢。修好上面的问题后可以手动执行：');
      for (const line of manualSteps({ kind, title, slug, changed }).slice(i)) console.error(line);
      return false;
    }
    if (result.detail) process.stdout.write(`${result.detail}\n`);
  }
  return true;
}

// 是否提交的判定：只有用户明确输入 y / yes 才提交（不区分大小写）。
// 直接回车、空输入、EOF、Ctrl+C、n/no 以及任何看不懂的输入，一律不提交——宁可不提交，也绝不误提交。
export function shouldCommit(answer, { interrupted = false, inputClosed = false } = {}) {
  if (interrupted || inputClosed) return false;
  const normalized = String(answer ?? '').trim().toLowerCase();
  return normalized === 'y' || normalized === 'yes';
}

async function maybeCommit({ prompter, kind, title, slug, changed, dryRun }) {
  if (!dryRun && !changed) {
    console.log('笔记没有变化，不需要提交。');
    return;
  }
  if (dryRun) {
    console.log('--dry-run：不写文件也不提交，将要执行的命令：');
    for (const step of buildGitSteps({ kind, title, slug, changed: true })) console.log(`  ${step.label}`);
    return;
  }
  const answer = await prompter.ask('提交并推送？(输入 y 提交，其它情况不提交)：');
  const commit = shouldCommit(answer, { interrupted: prompter.interrupted, inputClosed: prompter.inputClosed });
  if (!commit) {
    const lowered = answer.toLowerCase();
    const reason = prompter.interrupted
      ? '已取消'
      : lowered === 'n' || lowered === 'no'
        ? '选择了不提交'
        : prompter.inputClosed && !answer
          ? '没有收到回复（输入已结束），按「不提交」处理'
          : answer === ''
            ? '直接回车，按「不提交」处理'
            : `按「不提交」处理（回复「${answer}」不是 y / yes）`;
    console.log(`${reason}。文件已保存，没有提交。之后可以手动执行：`);
    for (const line of manualSteps({ kind, title, slug, changed })) console.log(line);
    return;
  }
  console.log('');
  if (gitCommitAndPush({ kind, title, slug, changed })) {
    console.log(`\n✓ 已提交并推送：${renderCommitMessage(kind, title)}`);
  } else {
    process.exitCode = 1;
  }
}
// 读回正文算字数并写回 minutes（立即写盘，后面失败也不影响文件）
function refreshMinutes(filePath, original) {
  const raw = fs.readFileSync(filePath, 'utf8');
  const parsed = parseNote(raw);
  if (!parsed) return null;
  const minutes = estimateMinutes(parsed.body);
  const next = updateMinutesInRaw(raw, minutes);
  const before = parseNote(original);
  const changed = Boolean(before) && (before.minutes !== minutes || next !== raw);
  if (next !== raw) fs.writeFileSync(filePath, next, 'utf8');
  return { minutes, chars: countChineseChars(parsed.body), changed, parsed };
}

// 编辑器退出后读回文件：异步编辑器（code 等）命令一返回就轮到用户保存，先提示「按回车继续」；阻塞式编辑器（notepad）已经等过文件关闭，直接读。
async function readAfterEditor(prompter, editor, filePath) {
  if (isAsyncEditor(editor.command, editor.args)) {
    console.log(`提示：${editor.command} 是异步启动的，写完并保存、关闭标签页后，回到这里按回车继续（Ctrl+C 可取消，文件会保留）。`);
    await prompter.wait('保存并关闭后按回车继续...');
    return { state: prompter.interrupted && prompter.inputClosed ? 'cancelled' : 'read', content: fs.readFileSync(filePath, 'utf8') };
  }
  return { state: 'read', content: fs.readFileSync(filePath, 'utf8') };
}

// ---------- 两个入口 ----------

async function cmdNew(prompter, { title: cliTitle, editorOverride, dryRun }) {
  const now = new Date();
  const title = await askTitle(prompter, cliTitle);
  if (!title) return;
  const slug = await askSlug(prompter, now);
  if (!slug) return;
  const summary = await askSummary(prompter);
  const built = buildNewNote({ slug, title, summary, date: formatDate(now) }, now);
  const rel = `content/notes/${slug}.md`;
  if (dryRun) {
    console.log(`\n--dry-run：将写入 ${rel}\n\n${built.content}`);
    for (const step of buildGitSteps({ kind: 'new', title, slug, changed: true })) console.log(`  ${step.label}`);
    return;
  }
  fs.mkdirSync(NOTES_DIR, { recursive: true });
  fs.writeFileSync(built.path, built.content, 'utf8');
  console.log(`\n已创建 ${rel}（minutes 先填 ${built.meta.minutes} 占位），接下来打开编辑器写正文。`);

  const editor = resolveEditor(process.env, editorOverride);
  const opened = openEditor(built.path, editor);
  if (!opened.ok) {
    console.log(`编辑器没能正常打开：${opened.detail}`);
    console.log(`文件已经保留在 ${rel}，可以直接用记事本写；也可以用 --editor 指定编辑器：`);
    console.log(`  pnpm note edit ${slug} --editor "code -w"`);
    return;
  }
  const read = await readAfterEditor(prompter, editor, built.path);
  if (read.state === 'cancelled') {
    console.log(`已取消，没有更新 minutes、没有提交。文件保留在 ${rel}。`);
    return;
  }
  if (read.content === built.content) console.log('提示：正文还是占位内容，minutes 按占位正文估算；之后可以用 pnpm note edit ' + slug + ' 继续写。');
  const refreshed = refreshMinutes(built.path, built.content);
  if (!refreshed) {
    console.error('保存后的 frontmatter 不完整（需要 --- 包裹），minutes 没能更新，也没有提交。');
    process.exitCode = 1;
    return;
  }
  console.log(`正文中文字数 ${refreshed.chars}，minutes 更新为 ${refreshed.minutes}（约 300 字 / 分钟）。`);
  await maybeCommit({ prompter, kind: 'new', title, slug, changed: true, dryRun });
}

async function cmdEdit(prompter, { slug, editorOverride, dryRun }) {
  if (!slug || !validateSlug(slug).ok) {
    console.error('用法：pnpm note edit <slug>（slug 只能是小写字母、数字和连字符）');
    process.exitCode = 1;
    return;
  }
  const file = noteFile(slug);
  const rel = `content/notes/${slug}.md`;
  if (!fs.existsSync(file)) {
    console.error(`没有找到 ${rel}。`);
    const names = fs.existsSync(NOTES_DIR) ? fs.readdirSync(NOTES_DIR).filter((f) => f.endsWith('.md')).map((f) => f.replace(/\.md$/, '')) : [];
    if (names.length) {
      console.error('可编辑的笔记：');
      for (const name of names) console.error(`  pnpm note edit ${name}`);
    } else {
      console.error('content/notes 下还没有笔记，先 pnpm note 新建一篇。');
    }
    process.exitCode = 1;
    return;
  }
  const original = fs.readFileSync(file, 'utf8');
  const parsedOriginal = parseNote(original);
  if (!parsedOriginal) {
    console.error(`${rel} 的 frontmatter 不完整（需要 --- 包裹），请先手动修正。`);
    process.exitCode = 1;
    return;
  }
  if (dryRun) {
    const wanted = estimateMinutes(parsedOriginal.body);
    console.log(`--dry-run：${rel} 当前 minutes=${parsedOriginal.minutes}，按当前正文估算应为 ${wanted}。`);
    for (const step of buildGitSteps({ kind: 'edit', title: parsedOriginal.title, slug, changed: true })) console.log(`  ${step.label}`);
    return;
  }
  const editor = resolveEditor(process.env, editorOverride);
  const opened = openEditor(file, editor);
  if (!opened.ok) {
    console.log(`编辑器没能正常打开：${opened.detail}`);
    console.log(`文件没有改动。可以用 --editor 指定编辑器：pnpm note edit ${slug} --editor "code -w"`);
    process.exitCode = 1;
    return;
  }
  const read = await readAfterEditor(prompter, editor, file);
  if (read.state === 'cancelled') {
    console.log(`已取消，没有提交。文件保留在 ${rel}。`);
    return;
  }
  if (read.content === original) {
    console.log('文件没有变化，没有提交。');
    return;
  }
  const refreshed = refreshMinutes(file, original);
  if (!refreshed) {
    console.error('保存后的 frontmatter 不完整（需要 --- 包裹），文件已保留，没有更新 minutes，也没有提交。');
    process.exitCode = 1;
    return;
  }
  if (refreshed.changed) {
    console.log(`正文中文字数 ${refreshed.chars}，minutes 更新为 ${refreshed.minutes}（约 300 字 / 分钟）。`);
  } else {
    console.log(`minutes 保持不变（${refreshed.parsed.minutes}）。`);
  }
  await maybeCommit({ prompter, kind: 'edit', title: refreshed.parsed.title, slug, changed: true, dryRun });
}

export function parseArgs(argv) {
  const args = [...argv];
  let dryRun = false;
  let editorOverride = '';
  for (let i = 0; i < args.length; i += 1) {
    if (args[i] === '--dry-run') {
      dryRun = true;
      args.splice(i, 1);
      i -= 1;
    } else if (args[i] === '--editor' || args[i] === '-e') {
      editorOverride = args[i + 1] || '';
      args.splice(i, 2);
      i -= 1;
    }
  }
  if (args[0] === 'edit') return { mode: 'edit', slug: args[1], editorOverride, dryRun };
  if (args[0] === '--title' || args[0] === '-t') args.splice(0, 1);
  return { mode: 'new', title: args.length ? args.join(' ') : undefined, editorOverride, dryRun };
}

export async function main(argv = process.argv.slice(2)) {
  const opts = parseArgs(argv);
  const prompter = createPrompter();
  try {
    if (opts.mode === 'edit') await cmdEdit(prompter, opts);
    else await cmdNew(prompter, opts);
  } finally {
    prompter.close();
  }
}

const isDirectRun = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirectRun) {
  main().catch((error) => {
    console.error(error && error.message ? error.message : error);
    process.exitCode = 1;
  });
}