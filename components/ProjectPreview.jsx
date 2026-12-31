// 项目预览全部用 SVG 画，不引位图：深浅色自动跟随变量，缩放不糊，也不用额外请求。
// 每一拍对应一张不同的卡片内容，滚动切换时跟着 beat 变。
const SANS =
  "system-ui, -apple-system, 'SF Pro Display', 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif";
const MONO = 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';

const ink = 'var(--ink)';
const muted = 'var(--muted)';
const line = 'var(--line)';
const lineStrong = 'var(--line-strong)';
const paper = 'var(--paper)';
const surface = 'var(--surface)';
const accent = 'var(--accent)';
const accentInk = 'var(--accent-ink)';

// 统一卡片外框：三个项目共用同一张壳，只换内部内容
function CardFrame({ children, label }) {
  return (
    <svg
      viewBox="0 0 640 420"
      role="img"
      aria-label={label}
      style={{ transition: 'opacity 320ms ease' }}
    >
      <rect x="16" y="16" width="608" height="388" rx="20" fill={paper} stroke={line} />
      {children}
    </svg>
  );
}

/* ==================== 短剧分镜生成器 ==================== */

function StoryboardBeat0() {
  // 问题：手动抄写分镜，格式混乱
  return (
    <g>
      <text x="36" y="58" fontFamily={MONO} fontSize="9" fill={muted}>
        手抄分镜 · 格式乱
      </text>

      <rect x="36" y="76" width="180" height="7" rx="3" fill={lineStrong} />
      <rect x="60" y="94" width="240" height="6" rx="3" fill={line} />
      <rect x="36" y="110" width="150" height="6" rx="3" fill={line} />
      <rect x="80" y="126" width="200" height="6" rx="3" fill={line} />

      <line x1="36" y1="150" x2="604" y2="150" stroke={line} strokeDasharray="4 4" />

      <rect x="36" y="168" width="220" height="6" rx="3" fill={lineStrong} />
      <rect x="36" y="184" width="180" height="6" rx="3" fill={line} />
      <rect x="70" y="200" width="260" height="6" rx="3" fill={line} />
      <rect x="36" y="216" width="140" height="6" rx="3" fill={line} />

      <line x1="36" y1="240" x2="604" y2="240" stroke={line} strokeDasharray="4 4" />

      <rect x="36" y="258" width="200" height="6" rx="3" fill={lineStrong} />
      <rect x="56" y="274" width="230" height="6" rx="3" fill={line} />
      <rect x="36" y="290" width="160" height="6" rx="3" fill={line} />

      <text x="420" y="90" fontFamily={MONO} fontSize="10" fill={muted}>01</text>
      <rect x="446" y="82" width="100" height="5" rx="2" fill={line} />

      <text x="420" y="170" fontFamily={MONO} fontSize="10" fill={muted}>02</text>
      <rect x="446" y="162" width="120" height="5" rx="2" fill={line} />

      <text x="420" y="260" fontFamily={MONO} fontSize="10" fill={muted}>03</text>
      <rect x="446" y="252" width="90" height="5" rx="2" fill={line} />

      <text x="36" y="366" fontFamily={MONO} fontSize="9" fill={muted}>
        半小时 · 格式每次都不一样
      </text>
    </g>
  );
}

function StoryboardBeat1() {
  // 方案：工具界面——左栏输入，右栏生成
  return (
    <g>
      <text x="36" y="58" fontFamily={MONO} fontSize="9" fill={muted}>
        本地工具 · 填三个空就出结果
      </text>

      {/* 左栏：输入区 */}
      <rect x="36" y="80" width="220" height="280" rx="12" fill={surface} stroke={line} />

      <text x="56" y="108" fontFamily={SANS} fontSize="11" fill={muted}>主题</text>
      <rect x="56" y="116" width="180" height="28" rx="8" fill={paper} stroke={line} />
      <text x="68" y="134" fontFamily={SANS} fontSize="11" fill={ink}>都市 · 反转</text>

      <text x="56" y="164" fontFamily={SANS} fontSize="11" fill={muted}>剧本原文</text>
      <rect x="56" y="172" width="180" height="60" rx="8" fill={paper} stroke={line} />
      <rect x="68" y="186" width="150" height="5" rx="2" fill={line} />
      <rect x="68" y="198" width="130" height="5" rx="2" fill={line} />
      <rect x="68" y="210" width="140" height="5" rx="2" fill={line} />

      <text x="56" y="256" fontFamily={SANS} fontSize="11" fill={muted}>风格</text>
      <rect x="56" y="264" width="180" height="28" rx="8" fill={paper} stroke={line} />
      <text x="68" y="282" fontFamily={SANS} fontSize="11" fill={ink}>电影感 · 冷调</text>

      <rect x="56" y="312" width="180" height="32" rx="16" fill={accent} />
      <text x="146" y="333" fontFamily={SANS} fontSize="11" fontWeight="500" fill={accentInk} textAnchor="middle">
        生成 5 条分镜
      </text>

      {/* 右栏：结果占位 */}
      <rect x="280" y="80" width="324" height="280" rx="12" fill={surface} stroke={line} />
      <text x="300" y="108" fontFamily={MONO} fontSize="9" fill={muted}>输出 · 五条分镜</text>

      {[0, 1, 2].map((i) => (
        <g key={i}>
          <text x="300" y={138 + i * 44} fontFamily={MONO} fontSize="10" fill={accent}>
            {String(i + 1).padStart(2, '0')}
          </text>
          <rect x="326" y={130 + i * 44} width="200" height="6" rx="3" fill={lineStrong} />
          <rect x="326" y={144 + i * 44} width="140" height="4" rx="2" fill={line} />
        </g>
      ))}

      <rect x="300" y="276" width="80" height="22" rx="11" stroke={line} fill="none" />
      <text x="340" y="291" fontFamily={MONO} fontSize="8" fill={muted} textAnchor="middle">
        导出 md
      </text>
      <rect x="392" y="276" width="80" height="22" rx="11" stroke={line} fill="none" />
      <text x="432" y="291" fontFamily={MONO} fontSize="8" fill={muted} textAnchor="middle">
        导出 json
      </text>
    </g>
  );
}

function StoryboardBeat2() {
  // 技术决策：安全架构
  return (
    <g>
      <text x="36" y="58" fontFamily={MONO} fontSize="9" fill={muted}>
        安全架构 · 密钥不进浏览器
      </text>

      <rect x="36" y="80" width="160" height="80" rx="12" fill={surface} stroke={line} />
      <text x="116" y="106" fontFamily={SANS} fontSize="11" fontWeight="500" fill={ink} textAnchor="middle">
        浏览器页面
      </text>
      <rect x="56" y="120" width="120" height="5" rx="2" fill={line} />
      <rect x="56" y="134" width="90" height="5" rx="2" fill={line} />
      <text x="116" y="152" fontFamily={MONO} fontSize="8" fill={muted} textAnchor="middle">
        textContent 渲染
      </text>

      <rect x="240" y="80" width="160" height="80" rx="12" fill={surface} stroke={accent} />
      <text x="320" y="106" fontFamily={SANS} fontSize="11" fontWeight="500" fill={ink} textAnchor="middle">
        127.0.0.1 本地服务
      </text>
      <rect x="260" y="120" width="120" height="5" rx="2" fill={line} />
      <rect x="260" y="134" width="100" height="5" rx="2" fill={line} />
      <text x="320" y="152" fontFamily={MONO} fontSize="8" fill={accent} textAnchor="middle">
        密钥只在内存里
      </text>

      <rect x="444" y="80" width="160" height="80" rx="12" fill={surface} stroke={line} />
      <text x="524" y="106" fontFamily={SANS} fontSize="11" fontWeight="500" fill={ink} textAnchor="middle">
        qwen3.6-plus
      </text>
      <rect x="464" y="120" width="120" height="5" rx="2" fill={line} />
      <rect x="464" y="134" width="80" height="5" rx="2" fill={line} />
      <text x="524" y="152" fontFamily={MONO} fontSize="8" fill={muted} textAnchor="middle">
        结构化输出约束
      </text>

      <line x1="196" y1="120" x2="240" y2="120" stroke={lineStrong} strokeWidth="1.5" />
      <line x1="400" y1="120" x2="444" y2="120" stroke={lineStrong} strokeWidth="1.5" />

      <rect x="36" y="200" width="568" height="120" rx="12" fill={surface} stroke={line} />
      <text x="56" y="228" fontFamily={SANS} fontSize="11" fontWeight="500" fill={ink}>
        三道防线
      </text>

      <circle cx="60" cy="252" r="3" fill={accent} />
      <text x="74" y="256" fontFamily={SANS} fontSize="10" fill={muted}>
        只监听本机，拒绝一切以点开头的路径
      </text>

      <circle cx="60" cy="276" r="3" fill={accent} />
      <text x="74" y="280" fontFamily={SANS} fontSize="10" fill={muted}>
        /api/health 只回掩码，不泄露 Key
      </text>

      <circle cx="60" cy="300" r="3" fill={accent} />
      <text x="74" y="304" fontFamily={SANS} fontSize="10" fill={muted}>
        模型输出一律 textContent，防提示注入 XSS
      </text>

      <text x="36" y="366" fontFamily={MONO} fontSize="9" fill={muted}>
        踩坑：结构化输出与深度思考互斥，改用提示词约束 JSON
      </text>
    </g>
  );
}

function StoryboardBeat3() {
  // 结果：五条整齐分镜 + 导出
  const rows = [0, 1, 2, 3, 4];

  return (
    <g>
      <text x="36" y="58" fontFamily={MONO} fontSize="9" fill={muted}>
        10–30 秒 · 五条分镜整齐输出
      </text>

      {rows.map((i) => {
        const y = 76 + i * 52;
        return (
          <g key={i}>
            <text x="36" y={y + 16} fontFamily={MONO} fontSize="11" fill={accent}>
              {String(i + 1).padStart(2, '0')}
            </text>
            <rect x="64" y={y + 6} width="280" height="7" rx="3" fill={lineStrong} />
            <rect x="64" y={y + 20} width="200" height="5" rx="2" fill={line} />

            <rect x="460" y={y + 4} width="60" height="14" rx="7" stroke={line} fill="none" />
            <text x="490" y={y + 14} fontFamily={MONO} fontSize="8" fill={muted} textAnchor="middle">
              {['全景', '近景', '特写', '跟拍', '空镜'][i]}
            </text>

            <rect x="532" y={y + 4} width="60" height="14" rx="7" fill={surface} stroke={line} />
            <text x="562" y={y + 14} fontFamily={MONO} fontSize="8" fill={muted} textAnchor="middle">
              复制
            </text>

            {i < 4 && <line x1="36" y1={y + 40} x2="604" y2={y + 40} stroke={line} />}
          </g>
        );
      })}

      <rect x="36" y="344" width="120" height="28" rx="14" fill={accent} />
      <text x="96" y="363" fontFamily={SANS} fontSize="10" fontWeight="500" fill={accentInk} textAnchor="middle">
        导出 Markdown
      </text>
      <rect x="168" y="344" width="120" height="28" rx="14" stroke={lineStrong} fill="none" />
      <text x="228" y="363" fontFamily={SANS} fontSize="10" fill={ink} textAnchor="middle">
        导出 JSON
      </text>
    </g>
  );
}

/* ==================== 测试类小程序 ==================== */

function MiniappBeat0() {
  // 问题：只有题目，没有结果
  return (
    <g>
      <text x="36" y="58" fontFamily={MONO} fontSize="9" fill={muted}>
        光有题目 · 测完不知道发什么
      </text>

      <rect x="200" y="80" width="240" height="280" rx="28" fill={surface} stroke={line} />
      <rect x="296" y="92" width="48" height="6" rx="3" fill={lineStrong} />

      <text x="220" y="124" fontFamily={MONO} fontSize="9" fill={muted}>
        TEST · 01
      </text>
      <rect x="220" y="134" width="160" height="10" rx="5" fill={lineStrong} />
      <rect x="220" y="152" width="120" height="6" rx="3" fill={line} />

      {[0, 1, 2].map((i) => {
        const y = 178 + i * 40;
        return (
          <g key={i}>
            <rect x="220" y={y} width="200" height="30" rx="10" fill={paper} stroke={line} />
            <rect x="234" y={y + 12} width="100" height="6" rx="3" fill={line} />
          </g>
        );
      })}

      <rect x="220" y="300" width="200" height="32" rx="16" stroke={line} fill="none" strokeDasharray="4 4" />
      <text x="320" y="320" fontFamily={MONO} fontSize="9" fill={muted} textAnchor="middle">
        没有结果页 · 没法分享
      </text>

      <text x="500" y="180" fontFamily={SANS} fontSize="48" fontWeight="700" fill={line}>
        ?
      </text>
      <rect x="490" y="200" width="80" height="5" rx="2" fill={line} />
      <rect x="490" y="214" width="60" height="5" rx="2" fill={line} />
    </g>
  );
}

function MiniappBeat1() {
  // 方案：三条链路打通
  return (
    <g>
      <text x="36" y="58" fontFamily={MONO} fontSize="9" fill={muted}>
        三条链路 · 答题 → 结果 → 分享
      </text>

      {/* 第一步：答题 */}
      <rect x="36" y="100" width="160" height="140" rx="14" fill={surface} stroke={line} />
      <text x="116" y="128" fontFamily={SANS} fontSize="12" fontWeight="600" fill={ink} textAnchor="middle">
        1 · 答题
      </text>
      <rect x="56" y="144" width="120" height="6" rx="3" fill={lineStrong} />
      <rect x="56" y="160" width="100" height="5" rx="2" fill={line} />
      <rect x="56" y="174" width="110" height="5" rx="2" fill={line} />
      <rect x="56" y="196" width="120" height="20" rx="10" stroke={line} fill="none" />
      <text x="116" y="210" fontFamily={MONO} fontSize="8" fill={muted} textAnchor="middle">
        下一题
      </text>

      {/* 箭头 */}
      <text x="210" y="175" fontFamily={SANS} fontSize="16" fill={lineStrong} textAnchor="middle">
        →
      </text>

      {/* 第二步：结果 */}
      <rect x="230" y="100" width="160" height="140" rx="14" fill={surface} stroke={line} />
      <text x="310" y="128" fontFamily={SANS} fontSize="12" fontWeight="600" fill={ink} textAnchor="middle">
        2 · 结果
      </text>
      <rect x="250" y="144" width="120" height="6" rx="3" fill={lineStrong} />
      <rect x="250" y="160" width="90" height="5" rx="2" fill={line} />
      <rect x="250" y="174" width="100" height="5" rx="2" fill={line} />
      <rect x="250" y="196" width="120" height="20" rx="10" fill={accent} />
      <text x="310" y="210" fontFamily={MONO} fontSize="8" fill={accentInk} textAnchor="middle">
        查看结果
      </text>

      {/* 箭头 */}
      <text x="404" y="175" fontFamily={SANS} fontSize="16" fill={lineStrong} textAnchor="middle">
        →
      </text>

      {/* 第三步：分享 */}
      <rect x="424" y="100" width="180" height="140" rx="14" fill={surface} stroke={accent} />
      <text x="514" y="128" fontFamily={SANS} fontSize="12" fontWeight="600" fill={ink} textAnchor="middle">
        3 · 分享
      </text>
      <rect x="444" y="144" width="140" height="6" rx="3" fill={lineStrong} />
      <rect x="444" y="160" width="110" height="5" rx="2" fill={line} />
      <rect x="444" y="174" width="120" height="5" rx="2" fill={line} />
      <rect x="444" y="196" width="140" height="20" rx="10" stroke={accent} fill="none" />
      <text x="514" y="210" fontFamily={MONO} fontSize="8" fill={accent} textAnchor="middle">
        分享给朋友
      </text>

      {/* 底部说明 */}
      <rect x="36" y="270" width="568" height="70" rx="12" fill={surface} stroke={line} />
      <text x="56" y="298" fontFamily={SANS} fontSize="11" fill={muted}>
        测完立刻出结果，结果页自带分享入口
      </text>
      <text x="56" y="320" fontFamily={SANS} fontSize="11" fill={muted}>
        把「测完想问别人」这件事接住
      </text>
    </g>
  );
}

function MiniappBeat2() {
  // 技术决策：四份结构独立
  return (
    <g>
      <text x="36" y="58" fontFamily={MONO} fontSize="9" fill={muted}>
        先定结构 · 四份独立建模
      </text>

      <rect x="36" y="84" width="130" height="100" rx="14" fill={surface} stroke={line} />
      <text x="101" y="112" fontFamily={SANS} fontSize="12" fontWeight="600" fill={ink} textAnchor="middle">
        题目
      </text>
      <rect x="56" y="126" width="90" height="5" rx="2" fill={line} />
      <rect x="56" y="140" width="70" height="5" rx="2" fill={line} />
      <rect x="56" y="154" width="80" height="5" rx="2" fill={line} />

      <rect x="180" y="84" width="130" height="100" rx="14" fill={surface} stroke={line} />
      <text x="245" y="112" fontFamily={SANS} fontSize="12" fontWeight="600" fill={ink} textAnchor="middle">
        选项
      </text>
      <rect x="200" y="126" width="90" height="5" rx="2" fill={line} />
      <rect x="200" y="140" width="80" height="5" rx="2" fill={line} />
      <rect x="200" y="154" width="60" height="5" rx="2" fill={line} />

      <rect x="324" y="84" width="130" height="100" rx="14" fill={surface} stroke={line} />
      <text x="389" y="112" fontFamily={SANS} fontSize="12" fontWeight="600" fill={ink} textAnchor="middle">
        计分规则
      </text>
      <rect x="344" y="126" width="90" height="5" rx="2" fill={line} />
      <rect x="344" y="140" width="70" height="5" rx="2" fill={line} />

      <rect x="468" y="84" width="130" height="100" rx="14" fill={surface} stroke={accent} />
      <text x="533" y="112" fontFamily={SANS} fontSize="12" fontWeight="600" fill={ink} textAnchor="middle">
        结果区间
      </text>
      <rect x="488" y="126" width="90" height="5" rx="2" fill={line} />
      <rect x="488" y="140" width="80" height="5" rx="2" fill={line} />
      <rect x="488" y="154" width="70" height="5" rx="2" fill={line} />

      <line x1="166" y1="134" x2="180" y2="134" stroke={lineStrong} strokeWidth="1.5" />
      <line x1="310" y1="134" x2="324" y2="134" stroke={lineStrong} strokeWidth="1.5" />
      <line x1="454" y1="134" x2="468" y2="134" stroke={lineStrong} strokeWidth="1.5" />

      <rect x="36" y="216" width="568" height="100" rx="12" fill={surface} stroke={line} />
      <text x="56" y="244" fontFamily={SANS} fontSize="11" fontWeight="500" fill={ink}>
        换一整套题都不用动界面
      </text>
      <text x="56" y="270" fontFamily={SANS} fontSize="10" fill={muted}>
        接口联调跑通之后才提审，避免返工重排队
      </text>

      <text x="36" y="356" fontFamily={MONO} fontSize="9" fill={muted}>
        需求 → 设计 → 实现 → 联调 → 提审 → 发布
      </text>
    </g>
  );
}

function MiniappBeat3() {
  // 结果：结果页 + 分享
  return (
    <g>
      <text x="36" y="58" fontFamily={MONO} fontSize="9" fill={muted}>
        已过审上线 · 结果可分享
      </text>

      <rect x="180" y="76" width="200" height="300" rx="26" fill={paper} stroke={line} />
      <rect x="256" y="88" width="48" height="6" rx="3" fill={lineStrong} />

      <rect x="200" y="110" width="160" height="140" rx="16" fill={surface} stroke={line} />
      <text x="280" y="138" fontFamily={MONO} fontSize="9" fill={muted} textAnchor="middle">
        你的结果是
      </text>
      <rect x="224" y="152" width="112" height="14" rx="7" fill={lineStrong} />
      <rect x="240" y="176" width="80" height="6" rx="3" fill={line} />
      <rect x="232" y="190" width="96" height="6" rx="3" fill={line} />
      <rect x="248" y="204" width="64" height="6" rx="3" fill={line} />

      <rect x="200" y="270" width="160" height="36" rx="18" fill={accent} />
      <text x="280" y="293" fontFamily={SANS} fontSize="11" fontWeight="500" fill={accentInk} textAnchor="middle">
        分享给朋友
      </text>

      <text x="280" y="330" fontFamily={MONO} fontSize="9" fill={muted} textAnchor="middle">
        已通过平台审核
      </text>

      <circle cx="460" cy="140" r="24" fill={accent} opacity="0.1" />
      <circle cx="460" cy="140" r="14" fill={accent} />
      <text x="460" y="145" fontFamily={SANS} fontSize="12" fontWeight="700" fill={accentInk} textAnchor="middle">
        ✓
      </text>
      <text x="460" y="186" fontFamily={SANS} fontSize="11" fontWeight="600" fill={ink} textAnchor="middle">
        正式上线
      </text>
      <text x="460" y="206" fontFamily={MONO} fontSize="9" fill={muted} textAnchor="middle">
        微信小程序
      </text>
    </g>
  );
}

/* ==================== 这个网站本身 ==================== */

function ThisSiteBeat0() {
  // 问题：传统简历密密麻麻
  return (
    <g>
      <text x="36" y="58" fontFamily={MONO} fontSize="9" fill={muted}>
        简历只讲「做过什么」 · 讲不清怎么想的
      </text>

      <rect x="36" y="80" width="300" height="280" rx="12" fill={paper} stroke={line} />

      <rect x="56" y="100" width="120" height="12" rx="6" fill={lineStrong} />
      <rect x="56" y="122" width="80" height="5" rx="2" fill={line} />

      <line x1="56" y1="140" x2="316" y2="140" stroke={line} />

      <rect x="56" y="156" width="60" height="7" rx="3" fill={lineStrong} />
      <rect x="56" y="172" width="240" height="5" rx="2" fill={line} />
      <rect x="56" y="184" width="220" height="5" rx="2" fill={line} />
      <rect x="56" y="196" width="200" height="5" rx="2" fill={line} />

      <rect x="56" y="220" width="60" height="7" rx="3" fill={lineStrong} />
      <rect x="56" y="236" width="240" height="5" rx="2" fill={line} />
      <rect x="56" y="248" width="180" height="5" rx="2" fill={line} />

      <rect x="56" y="272" width="60" height="7" rx="3" fill={lineStrong} />
      <rect x="56" y="288" width="240" height="5" rx="2" fill={line} />
      <rect x="56" y="300" width="210" height="5" rx="2" fill={line} />
      <rect x="56" y="312" width="190" height="5" rx="2" fill={line} />
      <rect x="56" y="324" width="150" height="5" rx="2" fill={line} />

      <text x="420" y="160" fontFamily={SANS} fontSize="40" fontWeight="700" fill={line}>
        为什么？
      </text>
      <rect x="410" y="176" width="140" height="6" rx="3" fill={line} />
      <rect x="410" y="192" width="100" height="6" rx="3" fill={line} />

      <text x="36" y="378" fontFamily={MONO} fontSize="9" fill={muted}>
        价值藏在判断里，不在罗列里
      </text>
    </g>
  );
}

function ThisSiteBeat1() {
  // 方案：作品卡片点开长成复盘弹层
  return (
    <g>
      <text x="36" y="58" fontFamily={MONO} fontSize="9" fill={muted}>
        作品卡片 · 点开长成复盘弹层
      </text>

      {/* 左边：竖排三张作品卡片 */}
      <rect x="36" y="88" width="240" height="72" rx="10" fill={surface} stroke={line} />
      <rect x="52" y="100" width="64" height="48" rx="6" fill={paper} stroke={line} />
      <rect x="132" y="106" width="120" height="7" rx="3" fill={lineStrong} />
      <rect x="132" y="122" width="90" height="5" rx="2" fill={line} />
      <rect x="36" y="172" width="240" height="72" rx="10" fill={surface} stroke={accent} />
      <rect x="52" y="184" width="64" height="48" rx="6" fill={paper} stroke={line} />
      <rect x="132" y="190" width="120" height="7" rx="3" fill={lineStrong} />
      <rect x="132" y="206" width="90" height="5" rx="2" fill={line} />
      <rect x="36" y="256" width="240" height="72" rx="10" fill={surface} stroke={line} />
      <rect x="52" y="268" width="64" height="48" rx="6" fill={paper} stroke={line} />
      <rect x="132" y="274" width="120" height="7" rx="3" fill={lineStrong} />
      <rect x="132" y="290" width="90" height="5" rx="2" fill={line} />

      {/* 共享元素放大 */}
      <line x1="276" y1="208" x2="340" y2="208" stroke={accent} strokeWidth="1.5" strokeDasharray="4 3" />

      {/* 右边：长成的复盘弹层 */}
      <rect x="340" y="88" width="264" height="272" rx="16" fill={paper} stroke={accent} />
      <text x="580" y="112" fontFamily={SANS} fontSize="12" fill={muted} textAnchor="middle">✕</text>
      <rect x="360" y="130" width="64" height="18" rx="9" fill={accent} />
      <text x="392" y="143" fontFamily={SANS} fontSize="9" fill={accentInk} textAnchor="middle">问题</text>
      <rect x="436" y="132" width="150" height="5" rx="2" fill={line} />
      <rect x="436" y="144" width="120" height="5" rx="2" fill={line} />
      <rect x="360" y="188" width="64" height="18" rx="9" fill={lineStrong} />
      <text x="392" y="201" fontFamily={SANS} fontSize="9" fill={ink} textAnchor="middle">方案</text>
      <rect x="436" y="190" width="150" height="5" rx="2" fill={line} />
      <rect x="436" y="202" width="110" height="5" rx="2" fill={line} />
      <rect x="360" y="246" width="64" height="18" rx="9" fill={lineStrong} />
      <text x="392" y="259" fontFamily={SANS} fontSize="9" fill={ink} textAnchor="middle">技术决策</text>
      <rect x="436" y="248" width="150" height="5" rx="2" fill={line} />
      <rect x="360" y="304" width="64" height="18" rx="9" fill={lineStrong} />
      <text x="392" y="317" fontFamily={SANS} fontSize="9" fill={ink} textAnchor="middle">结果</text>
      <rect x="436" y="306" width="150" height="5" rx="2" fill={line} />

      <text x="36" y="378" fontFamily={MONO} fontSize="9" fill={muted}>
        首页速览，点开走拦截路由长成复盘 · 底下那页不卸载
      </text>
    </g>
  );
}

function ThisSiteBeat2() {
  // 技术决策：架构标注
  return (
    <g>
      <text x="36" y="58" fontFamily={MONO} fontSize="9" fill={muted}>
        技术决策 · 每一个选择都有理由
      </text>

      <rect x="36" y="84" width="270" height="80" rx="12" fill={surface} stroke={line} />
      <text x="56" y="110" fontFamily={SANS} fontSize="12" fontWeight="600" fill={ink}>
        默认全部 SSR
      </text>
      <text x="56" y="130" fontFamily={SANS} fontSize="10" fill={muted}>
        只有真的需要交互才进 use client
      </text>
      <text x="56" y="148" fontFamily={MONO} fontSize="9" fill={accent}>
        首屏快 · SEO 好
      </text>

      <rect x="334" y="84" width="270" height="80" rx="12" fill={surface} stroke={line} />
      <text x="354" y="110" fontFamily={SANS} fontSize="12" fontWeight="600" fill={ink}>
        零外部资源
      </text>
      <text x="354" y="130" fontFamily={SANS} fontSize="10" fill={muted}>
        0 字库 · 0 位图 · 预览全用 SVG 画
      </text>
      <text x="354" y="148" fontFamily={MONO} fontSize="9" fill={accent}>
        加载快 · 不糊
      </text>

      <rect x="36" y="184" width="270" height="80" rx="12" fill={surface} stroke={line} />
      <text x="56" y="210" fontFamily={SANS} fontSize="12" fontWeight="600" fill={ink}>
        动画只动 transform / opacity
      </text>
      <text x="56" y="230" fontFamily={SANS} fontSize="10" fill={muted}>
        不触发 layout · 不卡
      </text>
      <text x="56" y="248" fontFamily={MONO} fontSize="9" fill={accent}>
        60fps 顺滑
      </text>

      <rect x="334" y="184" width="270" height="80" rx="12" fill={surface} stroke={accent} />
      <text x="354" y="210" fontFamily={SANS} fontSize="12" fontWeight="600" fill={ink}>
        拦截路由 layoutId
      </text>
      <text x="354" y="230" fontFamily={SANS} fontSize="10" fill={muted}>
        卡片与详情挂同一棵树 · 放大过渡
      </text>
      <text x="354" y="248" fontFamily={MONO} fontSize="9" fill={accent}>
        那一下放大的秘密
      </text>

      <text x="36" y="304" fontFamily={SANS} fontSize="11" fill={muted}>
        深浅色都过 WCAG AA · 一套设计 token
      </text>
      <rect x="36" y="320" width="568" height="1" fill={line} />
      <text x="36" y="350" fontFamily={MONO} fontSize="9" fill={muted}>
        Next.js 14 · Tailwind · Framer Motion
      </text>
    </g>
  );
}

function ThisSiteBeat3() {
  // 结果：Hero 区
  return (
    <g>
      <text x="36" y="58" fontFamily={MONO} fontSize="9" fill={muted}>
        你现在看的这一页就是产物
      </text>

      {/* 导航栏 */}
      <rect x="36" y="76" width="568" height="36" rx="18" fill={surface} stroke={line} />
      <text x="56" y="99" fontFamily={SANS} fontSize="11" fontWeight="600" fill={ink}>
        Elia
      </text>
      <rect x="540" y="88" width="48" height="12" rx="6" fill={line} />

      {/* 左栏：标题 + 简介 + 按钮 */}
      <text x="56" y="156" fontFamily={SANS} fontSize="24" fontWeight="700" fill={ink}>
        把想法做成
      </text>
      <text x="56" y="186" fontFamily={SANS} fontSize="24" fontWeight="700" fill={ink}>
        能上线的东西。
      </text>

      <rect x="56" y="206" width="220" height="6" rx="3" fill={line} />
      <rect x="56" y="222" width="180" height="6" rx="3" fill={line} />

      <rect x="56" y="250" width="90" height="32" rx="16" fill={accent} />
      <text x="101" y="271" fontFamily={SANS} fontSize="10" fontWeight="500" fill={accentInk} textAnchor="middle">
        看项目 →
      </text>
      <rect x="156" y="250" width="90" height="32" rx="16" stroke={lineStrong} fill="none" />
      <text x="201" y="271" fontFamily={SANS} fontSize="10" fill={ink} textAnchor="middle">
        读笔记
      </text>

      {/* 右栏：数据面板 */}
      <rect x="340" y="140" width="240" height="150" rx="16" fill={surface} stroke={line} />
      <text x="360" y="166" fontFamily={MONO} fontSize="9" fill={muted}>
        6 个项目
      </text>
      <text x="360" y="196" fontFamily={MONO} fontSize="28" fontWeight="700" fill={ink}>
        1
      </text>
      <text x="360" y="214" fontFamily={MONO} fontSize="9" fill={muted}>
        个已上线
      </text>
      <rect x="360" y="232" width="200" height="1" fill={line} />
      <text x="360" y="256" fontFamily={MONO} fontSize="9" fill={muted}>
        6 条路由 · 速览 + 复盘
      </text>
      <text x="360" y="274" fontFamily={MONO} fontSize="9" fill={muted}>
        0 字库 · 0 张位图
      </text>

      {/* 底部标签 */}
      {['SSR', 'SVG', 'Motion', 'A11y'].map((label, i) => (
        <g key={label}>
          <rect x={56 + i * 72} y="310" width="64" height="22" rx="11" stroke={line} fill="none" />
          <text x={88 + i * 72} y="325" fontFamily={MONO} fontSize="9" fill={muted} textAnchor="middle">
            {label}
          </text>
        </g>
      ))}

      <text x="36" y="366" fontFamily={MONO} fontSize="9" fill={muted}>
        首页速览 + 作品栏复盘 · 深浅色都过 WCAG AA
      </text>
    </g>
  );
}

/* ==================== Element Ref · 元素引用 ==================== */

function ElementRefBeat0() {
  // 问题：改哪里说不清
  return (
    <g>
      <text x="36" y="58" fontFamily={MONO} fontSize="9" fill={muted}>
        改网页最难说清的是「改哪里」
      </text>

      {/* 浏览器窗口 */}
      <rect x="36" y="80" width="360" height="280" rx="12" fill={paper} stroke={line} />
      <circle cx="54" cy="96" r="3" fill={line} />
      <circle cx="66" cy="96" r="3" fill={line} />
      <circle cx="78" cy="96" r="3" fill={lineStrong} />
      <rect x="96" y="90" width="280" height="12" rx="6" fill={surface} stroke={line} />
      <line x1="36" y1="110" x2="396" y2="110" stroke={line} />

      <rect x="56" y="128" width="140" height="10" rx="5" fill={lineStrong} />
      <rect x="56" y="150" width="300" height="5" rx="2" fill={line} />
      <rect x="56" y="162" width="260" height="5" rx="2" fill={line} />
      <rect x="56" y="174" width="280" height="5" rx="2" fill={line} />

      {/* 被高亮的目标元素 */}
      <rect x="56" y="200" width="180" height="44" rx="8" fill={surface} stroke={accent} strokeWidth="1.5" />
      <rect x="68" y="212" width="100" height="6" rx="3" fill={lineStrong} />
      <rect x="68" y="226" width="140" height="5" rx="2" fill={line} />
      <circle cx="56" cy="200" r="4" fill={accent} />
      <rect x="244" y="192" width="76" height="18" rx="9" fill={accent} />
      <text x="282" y="205" fontFamily={SANS} fontSize="9" fill={accentInk} textAnchor="middle">改这里？</text>

      {/* 右边：手写选择器的混乱 */}
      <text x="420" y="130" fontFamily={MONO} fontSize="9" fill={muted}>.hero .title ???</text>
      <line x1="420" y1="127" x2="560" y2="127" stroke={lineStrong} />
      <text x="420" y="158" fontFamily={MONO} fontSize="9" fill={muted}>#main &gt; div:nth-of-type(2)</text>
      <line x1="420" y1="155" x2="590" y2="155" stroke={lineStrong} />
      <text x="420" y="186" fontFamily={MONO} fontSize="9" fill={muted}>截图 + 手画箭头</text>
      <text x="480" y="266" fontFamily={SANS} fontSize="40" fontWeight="700" fill={line} textAnchor="middle">?</text>

      <text x="36" y="378" fontFamily={MONO} fontSize="9" fill={muted}>
        位置说不清，模型只能猜
      </text>
    </g>
  );
}

function ElementRefBeat1() {
  // 方案：点选元素，打包上下文送进模型
  return (
    <g>
      <text x="36" y="58" fontFamily={MONO} fontSize="9" fill={muted}>
        点选元素，把「改哪里、改成什么」交给模型
      </text>

      {/* 左：右栏浏览器 */}
      <rect x="36" y="80" width="280" height="280" rx="12" fill={surface} stroke={line} />
      <rect x="56" y="100" width="240" height="6" rx="3" fill={line} />
      <rect x="56" y="114" width="200" height="6" rx="3" fill={line} />
      <rect x="56" y="150" width="120" height="36" rx="8" fill={paper} stroke={accent} strokeWidth="1.5" />
      <rect x="56" y="128" width="92" height="18" rx="9" fill={accent} />
      <text x="102" y="141" fontFamily={SANS} fontSize="9" fill={accentInk} textAnchor="middle">① 改标题</text>
      <rect x="190" y="210" width="106" height="70" rx="6" fill="none" stroke={accent} strokeDasharray="4 3" />
      <text x="190" y="296" fontFamily={MONO} fontSize="8" fill={muted}>Shift 框选区域</text>
      <text x="56" y="330" fontFamily={MONO} fontSize="8" fill={muted}>Alt 点击选父元素</text>
      <rect x="56" y="240" width="60" height="40" rx="6" fill={paper} stroke={line} />
      <path d="M60 272 l14 -14 l10 10 l8 -8 l12 12" stroke={lineStrong} fill="none" />
      <circle cx="100" cy="252" r="3" fill={lineStrong} />
      <text x="124" y="264" fontFamily={MONO} fontSize="8" fill={muted}>截图附件</text>

      <text x="331" y="225" fontFamily={SANS} fontSize="16" fill={lineStrong} textAnchor="middle">→</text>

      {/* 右：打包的上下文 */}
      <rect x="346" y="80" width="258" height="280" rx="12" fill={surface} stroke={accent} />
      <text x="366" y="108" fontFamily={SANS} fontSize="11" fontWeight="600" fill={ink}>送进模型的上下文</text>
      {[
        ['选择器', 130], ['HTML', 158], ['样式', 186], ['截图', 214], ['页面地址', 242],
      ].map(([label, y]) => (
        <g key={label}>
          <circle cx="370" cy={y - 4} r="3" fill={accent} />
          <text x="382" y={y} fontFamily={MONO} fontSize="9" fill={muted}>{label}</text>
          <rect x="470" y={y - 8} width="110" height="5" rx="2" fill={line} />
        </g>
      ))}
      <rect x="366" y="280" width="218" height="32" rx="16" fill={accent} />
      <text x="475" y="301" fontFamily={SANS} fontSize="11" fontWeight="500" fill={accentInk} textAnchor="middle">连同要求一起发送</text>

      <text x="36" y="378" fontFamily={MONO} fontSize="9" fill={muted}>
        插件负责说清改哪里，改代码的是模型
      </text>
    </g>
  );
}

function ElementRefBeat2() {
  // 技术决策：三层拆开，统一编号对齐
  return (
    <g>
      <text x="36" y="58" fontFamily={MONO} fontSize="9" fill={muted}>
        三层拆开，统一编号对齐
      </text>

      <rect x="36" y="84" width="176" height="96" rx="12" fill={surface} stroke={line} />
      <text x="124" y="112" fontFamily={SANS} fontSize="11" fontWeight="600" fill={ink} textAnchor="middle">页面端</text>
      <text x="124" y="132" fontFamily={MONO} fontSize="8" fill={muted} textAnchor="middle">注入脚本 · 接口 v155</text>
      <rect x="56" y="148" width="136" height="5" rx="2" fill={line} />
      <rect x="56" y="160" width="100" height="5" rx="2" fill={line} />

      <rect x="232" y="84" width="176" height="96" rx="12" fill={surface} stroke={accent} />
      <text x="320" y="112" fontFamily={SANS} fontSize="11" fontWeight="600" fill={ink} textAnchor="middle">宿主端</text>
      <text x="320" y="132" fontFamily={MONO} fontSize="8" fill={accent} textAnchor="middle">本机路由 · 记录存本机</text>
      <rect x="252" y="148" width="136" height="5" rx="2" fill={line} />
      <rect x="252" y="160" width="100" height="5" rx="2" fill={line} />

      <rect x="428" y="84" width="176" height="96" rx="12" fill={surface} stroke={line} />
      <text x="516" y="112" fontFamily={SANS} fontSize="11" fontWeight="600" fill={ink} textAnchor="middle">界面端</text>
      <text x="516" y="132" fontFamily={MONO} fontSize="8" fill={muted} textAnchor="middle">标注胶囊 · 批注条</text>
      <rect x="448" y="148" width="136" height="5" rx="2" fill={line} />
      <rect x="448" y="160" width="100" height="5" rx="2" fill={line} />

      <line x1="212" y1="132" x2="232" y2="132" stroke={lineStrong} strokeWidth="1.5" />
      <line x1="408" y1="132" x2="428" y2="132" stroke={lineStrong} strokeWidth="1.5" />

      <rect x="36" y="204" width="568" height="72" rx="12" fill={surface} stroke={line} />
      <text x="56" y="230" fontFamily={SANS} fontSize="11" fontWeight="500" fill={ink}>同一轮标注，编号跨页对齐</text>
      <circle cx="70" cy="254" r="10" fill={accent} />
      <text x="70" y="258" fontFamily={MONO} fontSize="9" fill={accentInk} textAnchor="middle">1</text>
      <circle cx="110" cy="254" r="10" fill={accent} />
      <text x="110" y="258" fontFamily={MONO} fontSize="9" fill={accentInk} textAnchor="middle">2</text>
      <circle cx="150" cy="254" r="10" fill={accent} />
      <text x="150" y="258" fontFamily={MONO} fontSize="9" fill={accentInk} textAnchor="middle">3</text>
      <text x="180" y="258" fontFamily={MONO} fontSize="9" fill={muted}>换页接着编号 · 关拾取保留胶囊</text>

      <rect x="36" y="296" width="568" height="48" rx="12" fill={surface} stroke={line} />
      <circle cx="60" cy="314" r="3" fill={accent} />
      <text x="74" y="318" fontFamily={SANS} fontSize="10" fill={muted}>快速连点不撞号 · 删除后重排</text>
      <circle cx="60" cy="334" r="3" fill={accent} />
      <text x="74" y="338" fontFamily={SANS} fontSize="10" fill={muted}>旧页面与新宿主可同时运行</text>

      <text x="36" y="378" fontFamily={MONO} fontSize="9" fill={muted}>
        编号是三层之间的共同语言
      </text>
    </g>
  );
}

function ElementRefBeat3() {
  // 结果：已发布的插件
  return (
    <g>
      <text x="36" y="58" fontFamily={MONO} fontSize="9" fill={muted}>
        已发布到 npm 与 GitHub Release
      </text>

      <rect x="36" y="80" width="300" height="200" rx="12" fill={paper} stroke={line} />
      <text x="56" y="108" fontFamily={MONO} fontSize="9" fill={muted}>npm · MIT</text>
      <text x="56" y="140" fontFamily={SANS} fontSize="16" fontWeight="700" fill={ink}>dsh-element-ref</text>
      <rect x="56" y="156" width="80" height="24" rx="12" fill={accent} />
      <text x="96" y="172" fontFamily={MONO} fontSize="10" fill={accentInk} textAnchor="middle">0.18.1</text>
      <rect x="56" y="196" width="240" height="5" rx="2" fill={line} />
      <rect x="56" y="210" width="200" height="5" rx="2" fill={line} />
      <rect x="56" y="224" width="220" height="5" rx="2" fill={line} />
      <circle cx="280" cy="110" r="16" fill={accent} opacity="0.1" />
      <circle cx="280" cy="110" r="10" fill={accent} />
      <text x="280" y="115" fontFamily={SANS} fontSize="12" fontWeight="700" fill={accentInk} textAnchor="middle">✓</text>
      <text x="280" y="146" fontFamily={SANS} fontSize="10" fontWeight="600" fill={ink} textAnchor="middle">已发布</text>

      {/* 三个模型工具 */}
      {[
        ['element_ref_details', '读取标注与截图', 80],
        ['element_ref_resolve', '核对选择器仍命中', 148],
        ['element_ref_verify', '改完按预期校验', 216],
      ].map(([name, sub, y]) => (
        <g key={name}>
          <rect x="360" y={y} width="244" height="56" rx="12" fill={surface} stroke={line} />
          <circle cx="376" cy={y + 22} r="3" fill={accent} />
          <text x="388" y={y + 26} fontFamily={MONO} fontSize="10" fill={ink}>{name}</text>
          <text x="388" y={y + 44} fontFamily={MONO} fontSize="8" fill={muted}>{sub}</text>
        </g>
      ))}

      <rect x="36" y="300" width="568" height="44" rx="12" fill={surface} stroke={line} />
      <text x="56" y="326" fontFamily={SANS} fontSize="10" fill={muted}>桌面 DSH 右栏浏览器 · 网页版与外部浏览器有边界</text>

      <text x="36" y="378" fontFamily={MONO} fontSize="9" fill={muted}>
        插件说清改哪里，改代码的是模型
      </text>
    </g>
  );
}

/* ==================== 群星日记 · Astra Diary ==================== */

function AstraDiaryBeat0() {
  // 问题：长文字列表看不清状态
  return (
    <g>
      <text x="36" y="58" fontFamily={MONO} fontSize="9" fill={muted}>
        记录只要几秒，回看却看不清
      </text>

      <rect x="36" y="80" width="300" height="280" rx="12" fill={surface} stroke={line} />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const y = 108 + i * 32;
        return (
          <g key={i}>
            <text x="56" y={y} fontFamily={MONO} fontSize="8" fill={muted}>12-{String(i + 1).padStart(2, "0")}</text>
            <rect x="100" y={y - 8} width={200 - (i % 3) * 30} height="5" rx="2" fill={line} />
            <rect x="100" y={y + 2} width={160 - (i % 4) * 20} height="5" rx="2" fill={line} />
          </g>
        );
      })}

      <text x="400" y="150" fontFamily={SANS} fontSize="26" fontWeight="700" fill={line}>最近发生了</text>
      <text x="400" y="186" fontFamily={SANS} fontSize="26" fontWeight="700" fill={line}>什么？</text>
      <rect x="400" y="206" width="160" height="5" rx="2" fill={line} />
      <rect x="400" y="220" width="120" height="5" rx="2" fill={line} />
      {/* 没有上色的日历 */}
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3, 4, 5, 6].map((c) => (
          <rect key={r + "-" + c} x={400 + c * 24} y={250 + r * 24} width="16" height="16" rx="3" fill={line} />
        ))
      )}

      <text x="36" y="378" fontFamily={MONO} fontSize="9" fill={muted}>
        一长串文字，拼不出最近的状态
      </text>
    </g>
  );
}

function AstraDiaryBeat1() {
  // 方案：情绪点阵 + 日历 + 光谱节律
  return (
    <g>
      <text x="36" y="58" fontFamily={MONO} fontSize="9" fill={muted}>
        选心情写几句，拼成自己的心象
      </text>

      <text x="56" y="92" fontFamily={MONO} fontSize="8" fill={muted}>12 种情绪 · 强度默认 3</text>
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3].map((c) => {
          const sel = r === 0 && c === 1;
          return (
            <circle key={r + "-" + c} cx={64 + c * 40} cy={116 + r * 36} r="9"
              fill={sel ? accent : r === 1 ? lineStrong : line} stroke={sel ? accent : line} />
          );
        })
      )}

      <rect x="280" y="80" width="324" height="120" rx="12" fill={surface} stroke={line} />
      <text x="300" y="100" fontFamily={MONO} fontSize="8" fill={muted}>日历回看</text>
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((c) => (
          <rect key={r + "-" + c} x={300 + c * 29} y={112 + r * 21} width="16" height="16" rx="3"
            fill={accent} opacity={[0.15, 0.35, 0.6, 1][(r + c) % 4]} />
        ))
      )}

      <rect x="36" y="220" width="280" height="140" rx="12" fill={surface} stroke={line} />
      <text x="56" y="242" fontFamily={MONO} fontSize="8" fill={muted}>情绪光谱</text>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <rect key={i} x={56 + i * 32} y={330 - [40, 70, 55, 90, 60, 35, 75, 50][i]} width="18"
          height={[40, 70, 55, 90, 60, 35, 75, 50][i]} rx="3" fill={accent} opacity={0.3 + (i % 4) * 0.2} />
      ))}

      <rect x="336" y="220" width="268" height="140" rx="12" fill={surface} stroke={line} />
      <text x="356" y="242" fontFamily={MONO} fontSize="8" fill={muted}>节律热力</text>
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3, 4, 5, 6].map((c) => (
          <rect key={r + "-" + c} x={356 + c * 33} y={256 + r * 22} width="24" height="14" rx="3"
            fill={accent} opacity={[0.2, 0.5, 0.8][(r + c) % 3]} />
        ))
      )}
      <rect x="356" y="330" width="52" height="18" rx="9" fill={accent} />
      <text x="382" y="343" fontFamily={MONO} fontSize="8" fill={accentInk} textAnchor="middle">近7天</text>
      <rect x="416" y="330" width="52" height="18" rx="9" fill="none" stroke={line} />
      <text x="442" y="343" fontFamily={MONO} fontSize="8" fill={muted} textAnchor="middle">30天</text>
      <rect x="476" y="330" width="52" height="18" rx="9" fill="none" stroke={line} />
      <text x="502" y="343" fontFamily={MONO} fontSize="8" fill={muted} textAnchor="middle">全部</text>

      <text x="36" y="378" fontFamily={MONO} fontSize="9" fill={muted}>
        近 7 天 / 30 天 / 全部，主导情绪一眼可见
      </text>
    </g>
  );
}

function AstraDiaryBeat2() {
  // 技术决策：一份 dist 两端用，记录默认私密
  return (
    <g>
      <text x="36" y="58" fontFamily={MONO} fontSize="9" fill={muted}>
        一份 dist 两端用，记录默认私密
      </text>

      <rect x="232" y="80" width="176" height="56" rx="12" fill={surface} stroke={accent} />
      <text x="320" y="104" fontFamily={SANS} fontSize="11" fontWeight="600" fill={ink} textAnchor="middle">同一份 dist</text>
      <text x="320" y="122" fontFamily={MONO} fontSize="8" fill={muted} textAnchor="middle">Vite 构建</text>
      <line x1="320" y1="136" x2="160" y2="168" stroke={lineStrong} strokeWidth="1.5" />
      <line x1="320" y1="136" x2="480" y2="168" stroke={lineStrong} strokeWidth="1.5" />

      <rect x="60" y="168" width="200" height="72" rx="12" fill={surface} stroke={line} />
      <text x="160" y="196" fontFamily={SANS} fontSize="11" fontWeight="600" fill={ink} textAnchor="middle">Web · PWA</text>
      <text x="160" y="216" fontFamily={MONO} fontSize="8" fill={muted} textAnchor="middle">离线可用</text>
      <rect x="380" y="168" width="200" height="72" rx="12" fill={surface} stroke={line} />
      <text x="480" y="196" fontFamily={SANS} fontSize="11" fontWeight="600" fill={ink} textAnchor="middle">Android · Capacitor</text>
      <text x="480" y="216" fontFamily={MONO} fontSize="8" fill={muted} textAnchor="middle">6.0+ · 无多余权限</text>

      <rect x="36" y="260" width="568" height="56" rx="12" fill={surface} stroke={line} />
      <text x="56" y="284" fontFamily={SANS} fontSize="10" fontWeight="500" fill={ink}>记录默认私密</text>
      <text x="56" y="304" fontFamily={MONO} fontSize="9" fill={muted}>「宇宙」单独成层 · 主动发布才进入 · 本机存储</text>

      <rect x="36" y="330" width="220" height="28" rx="14" fill="none" stroke={line} />
      <circle cx="56" cy="344" r="3" fill={accent} />
      <text x="70" y="348" fontFamily={MONO} fontSize="9" fill={muted}>&gt;50ms 帧：9 → 2</text>

      <text x="36" y="378" fontFamily={MONO} fontSize="9" fill={muted}>
        公开广场是展示层，不是多人服务器
      </text>
    </g>
  );
}

function AstraDiaryBeat3() {
  // 结果：Release 与验证徽章
  return (
    <g>
      <text x="36" y="58" fontFamily={MONO} fontSize="9" fill={muted}>
        2026-12-21 记录的验证结果
      </text>

      {/* 手机 mockup */}
      <rect x="60" y="76" width="180" height="300" rx="26" fill={paper} stroke={line} />
      <rect x="126" y="88" width="48" height="6" rx="3" fill={lineStrong} />
      <circle cx="96" cy="124" r="8" fill={accent} />
      <circle cx="124" cy="124" r="8" fill={lineStrong} />
      <circle cx="152" cy="124" r="8" fill={line} />
      <circle cx="180" cy="124" r="8" fill={line} />
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3, 4].map((c) => (
          <rect key={r + "-" + c} x={80 + c * 28} y={150 + r * 28} width="20" height="20" rx="4"
            fill={accent} opacity={[0.2, 0.5, 0.8, 1][(r + c) % 4]} />
        ))
      )}
      <rect x="80" y="320" width="140" height="32" rx="16" fill={accent} />
      <text x="150" y="341" fontFamily={SANS} fontSize="11" fontWeight="500" fill={accentInk} textAnchor="middle">记一笔</text>

      {/* Release 卡片 */}
      <rect x="280" y="80" width="324" height="130" rx="12" fill={surface} stroke={line} />
      <text x="300" y="106" fontFamily={MONO} fontSize="9" fill={muted}>GitHub Release</text>
      <text x="300" y="134" fontFamily={SANS} fontSize="14" fontWeight="700" fill={ink}>v6.1.0</text>
      <text x="300" y="158" fontFamily={MONO} fontSize="9" fill={muted}>Android 8.09 MiB</text>
      <text x="300" y="178" fontFamily={MONO} fontSize="9" fill={muted}>Web 静态包 · PWA 离线</text>
      <circle cx="560" cy="110" r="14" fill={accent} />
      <text x="560" y="115" fontFamily={SANS} fontSize="12" fontWeight="700" fill={accentInk} textAnchor="middle">✓</text>

      {/* 测试徽章 */}
      {[
        ['Vitest', '98/98', 280], ['Playwright', '26/26', 392], ['axe', '0 违规', 504],
      ].map(([name, val, x]) => (
        <g key={name}>
          <rect x={x} y="230" width="100" height="40" rx="10" fill={surface} stroke={line} />
          <text x={x + 50} y="248" fontFamily={MONO} fontSize="9" fill={ink} textAnchor="middle">{name}</text>
          <text x={x + 50} y="264" fontFamily={MONO} fontSize="9" fill={accent} textAnchor="middle">{val}</text>
        </g>
      ))}

      <rect x="280" y="290" width="324" height="48" rx="12" fill={surface} stroke={line} />
      <text x="300" y="310" fontFamily={MONO} fontSize="8" fill={muted}>包名 com.weilan.journal 保留旧名</text>
      <text x="300" y="326" fontFamily={MONO} fontSize="8" fill={muted}>为兼容已有数据 · 品牌已改群星日记</text>

      <text x="36" y="378" fontFamily={MONO} fontSize="9" fill={muted}>
        Android 包与 Web 包已随 Release 发布
      </text>
    </g>
  );
}

/* ==================== 见好就收 · 盒老板的午夜热线 ==================== */

function BoxHotlineBeat0() {
  // 问题：报价不透明
  return (
    <g>
      <text x="36" y="58" fontFamily={MONO} fontSize="9" fill={muted}>
        报价靠藏起来的随机数，玩家没法理解
      </text>

      {/* 26 只盒子 */}
      {Array.from({ length: 26 }).map((_, i) => {
        const c = i % 6, r = Math.floor(i / 6);
        const mine = i === 9;
        return (
          <g key={i}>
            <rect x={56 + c * 36} y={96 + r * 34} width="28" height="24" rx="4"
              fill={surface} stroke={mine ? accent : line} strokeWidth={mine ? 1.5 : 1} />
            <text x={70 + c * 36} y={112 + r * 34} fontFamily={MONO} fontSize="7" fill={muted} textAnchor="middle">{i + 1}</text>
          </g>
        );
      })}

      {/* 报价电话 */}
      <rect x="420" y="100" width="160" height="64" rx="12" fill={surface} stroke={accent} />
      <text x="500" y="140" fontFamily={SANS} fontSize="24" fill={accent} textAnchor="middle">☎</text>
      <text x="500" y="190" fontFamily={SANS} fontSize="12" fontWeight="600" fill={ink} textAnchor="middle">报价电话</text>
      <text x="500" y="250" fontFamily={SANS} fontSize="36" fontWeight="700" fill={line} textAnchor="middle">?</text>
      <text x="500" y="280" fontFamily={MONO} fontSize="9" fill={muted} textAnchor="middle">接不接？</text>
      <rect x="420" y="300" width="160" height="40" rx="8" fill={surface} stroke={line} strokeDasharray="4 3" />
      <text x="500" y="324" fontFamily={MONO} fontSize="9" fill={muted} textAnchor="middle">随机数藏在这里</text>

      <text x="36" y="378" fontFamily={MONO} fontSize="9" fill={muted}>
        给得多给得少，说不清为什么
      </text>
    </g>
  );
}

function BoxHotlineBeat1() {
  // 方案：26 盒 9 轮 9 次报价
  return (
    <g>
      <text x="36" y="58" fontFamily={MONO} fontSize="9" fill={muted}>
        26 盒 · 9 轮 · 9 次报价，见好就收还是再开一只
      </text>

      {/* 盒子网格：已开/未开/命定盒 */}
      {Array.from({ length: 26 }).map((_, i) => {
        const c = i % 6, r = Math.floor(i / 6);
        const opened = [0, 3, 7, 12, 18].includes(i);
        const mine = i === 9;
        return (
          <rect key={i} x={56 + c * 36} y={96 + r * 34} width="28" height="24" rx="4"
            fill={mine ? accent : surface} opacity={opened ? 0.35 : mine ? 0.2 : 1}
            stroke={mine ? accent : opened ? line : lineStrong} strokeWidth={mine ? 1.5 : 1} />
        );
      })}
      <rect x="56" y="280" width="14" height="12" rx="3" fill={surface} stroke={lineStrong} />
      <text x="78" y="290" fontFamily={MONO} fontSize="8" fill={muted}>未开</text>
      <rect x="120" y="280" width="14" height="12" rx="3" fill={surface} stroke={line} opacity="0.35" />
      <text x="142" y="290" fontFamily={MONO} fontSize="8" fill={muted}>已开</text>
      <rect x="184" y="280" width="14" height="12" rx="3" fill={accent} opacity="0.2" stroke={accent} />
      <text x="206" y="290" fontFamily={MONO} fontSize="8" fill={muted}>命定盒</text>
      <text x="56" y="320" fontFamily={MONO} fontSize="8" fill={muted}>首开前可换命定盒 · 之后锁定</text>

      {/* 9 轮开盒数 */}
      <text x="400" y="100" fontFamily={MONO} fontSize="9" fill={muted}>每轮开盒数</text>
      {[6, 5, 4, 3, 2, 1, 1, 1, 1].map((n, i) => {
        const c = i % 3, r = Math.floor(i / 3);
        const cur = i === 3;
        return (
          <g key={i}>
            <rect x={400 + c * 40} y={116 + r * 30} width="30" height="22" rx="6"
              fill={cur ? accent : surface} stroke={cur ? accent : line} />
            <text x={415 + c * 40} y={131 + r * 30} fontFamily={MONO} fontSize="9"
              fill={cur ? accentInk : muted} textAnchor="middle">{n}</text>
          </g>
        );
      })}

      <rect x="400" y="230" width="204" height="60" rx="12" fill={surface} stroke={accent} />
      <text x="502" y="256" fontFamily={SANS} fontSize="11" fontWeight="600" fill={ink} textAnchor="middle">第 N 通报价</text>
      <text x="502" y="276" fontFamily={MONO} fontSize="9" fill={accent} textAnchor="middle">接受 / 拒绝</text>

      <text x="36" y="378" fontFamily={MONO} fontSize="9" fill={muted}>
        拒绝第九通后，守盒还是换盒
      </text>
    </g>
  );
}

function BoxHotlineBeat2() {
  // 技术决策：透明公式 + 规则引擎三端复用
  return (
    <g>
      <text x="36" y="58" fontFamily={MONO} fontSize="9" fill={muted}>
        报价可复算，规则与界面分离
      </text>

      <rect x="36" y="80" width="568" height="88" rx="12" fill={surface} stroke={line} />
      <text x="56" y="110" fontFamily={MONO} fontSize="10" fill={ink}>未开总额 ÷ 未开盒数 × 轮次系数</text>
      <text x="56" y="134" fontFamily={MONO} fontSize="9" fill={accent}>65% 72% 78% 83% 88% 92% 95% 98% 100%</text>
      <text x="56" y="154" fontFamily={MONO} fontSize="8" fill={muted}>向下截到三位有效数字 · 金额用整数分</text>

      <rect x="232" y="192" width="176" height="52" rx="12" fill={surface} stroke={accent} />
      <text x="320" y="214" fontFamily={SANS} fontSize="11" fontWeight="600" fill={ink} textAnchor="middle">规则引擎 engine.js</text>
      <text x="320" y="232" fontFamily={MONO} fontSize="8" fill={muted} textAnchor="middle">与界面独立</text>
      <line x1="320" y1="244" x2="135" y2="280" stroke={lineStrong} strokeWidth="1.5" />
      <line x1="320" y1="244" x2="320" y2="280" stroke={lineStrong} strokeWidth="1.5" />
      <line x1="320" y1="244" x2="505" y2="280" stroke={lineStrong} strokeWidth="1.5" />

      {[
        ['H5', 'Canvas · Web Audio', 60],
        ['微信小程序', 'WXML / WXSS', 245],
        ['抖音小游戏', '独立画布', 430],
      ].map(([name, sub, x]) => (
        <g key={name}>
          <rect x={x} y="280" width="150" height="48" rx="10" fill={surface} stroke={line} />
          <text x={x + 75} y="302" fontFamily={SANS} fontSize="10" fontWeight="600" fill={ink} textAnchor="middle">{name}</text>
          <text x={x + 75} y="318" fontFamily={MONO} fontSize="8" fill={muted} textAnchor="middle">{sub}</text>
        </g>
      ))}

      <text x="36" y="378" fontFamily={MONO} fontSize="9" fill={muted}>
        同一套规则，三端复用
      </text>
    </g>
  );
}

function BoxHotlineBeat3() {
  // 结果：可玩原型，多端工程
  return (
    <g>
      <text x="36" y="58" fontFamily={MONO} fontSize="9" fill={muted}>
        H5 原型 + 小程序工程 + 抖音工程
      </text>

      {/* H5 试玩屏 */}
      <rect x="36" y="80" width="300" height="220" rx="12" fill={paper} stroke={line} />
      <text x="56" y="104" fontFamily={MONO} fontSize="8" fill={muted}>双 BGM · 紧张段切换</text>
      {Array.from({ length: 12 }).map((_, i) => {
        const c = i % 4, r = Math.floor(i / 4);
        return (
          <rect key={i} x={56 + c * 64} y={116 + r * 34} width="52" height="26" rx="4" fill={surface} stroke={line} />
        );
      })}
      <rect x="56" y="240" width="260" height="36" rx="18" fill={accent} />
      <text x="186" y="263" fontFamily={SANS} fontSize="10" fontWeight="500" fill={accentInk} textAnchor="middle">报价：接受还是再开？</text>

      {/* 平台芯片 */}
      <rect x="360" y="80" width="244" height="56" rx="12" fill={surface} stroke={line} />
      <text x="380" y="104" fontFamily={SANS} fontSize="11" fontWeight="600" fill={ink}>微信小程序</text>
      <text x="380" y="122" fontFamily={MONO} fontSize="8" fill={muted}>离线可玩 · 逻辑已验证</text>
      <rect x="360" y="148" width="244" height="56" rx="12" fill={surface} stroke={line} />
      <text x="380" y="172" fontFamily={SANS} fontSize="11" fontWeight="600" fill={ink}>抖音小游戏</text>
      <text x="380" y="190" fontFamily={MONO} fontSize="8" fill={muted}>独立工程 · 本地榜单</text>
      <rect x="360" y="224" width="244" height="40" rx="20" fill="none" stroke={accent} />
      <text x="482" y="249" fontFamily={SANS} fontSize="11" fontWeight="600" fill={accent} textAnchor="middle">可玩原型 · 非已上架</text>

      <rect x="36" y="316" width="568" height="36" rx="12" fill={surface} stroke={line} />
      <text x="56" y="338" fontFamily={MONO} fontSize="8" fill={muted}>刷新保留未结束本局 · 已结算不重复入账 · 排行榜无账号登录</text>

      <text x="36" y="378" fontFamily={MONO} fontSize="9" fill={muted}>
        规则透明可复算，边界写清楚
      </text>
    </g>
  );
}

/* ==================== 组件出口 ==================== */

const VARIANTS = {
  storyboard: [StoryboardBeat0, StoryboardBeat1, StoryboardBeat2, StoryboardBeat3],
  miniapp: [MiniappBeat0, MiniappBeat1, MiniappBeat2, MiniappBeat3],
  thisSite: [ThisSiteBeat0, ThisSiteBeat1, ThisSiteBeat2, ThisSiteBeat3],
  elementRef: [ElementRefBeat0, ElementRefBeat1, ElementRefBeat2, ElementRefBeat3],
  astraDiary: [AstraDiaryBeat0, AstraDiaryBeat1, AstraDiaryBeat2, AstraDiaryBeat3],
  boxHotline: [BoxHotlineBeat0, BoxHotlineBeat1, BoxHotlineBeat2, BoxHotlineBeat3],
};

export default function ProjectPreview({ variant = 'storyboard', beat = 0 }) {
  const beats = VARIANTS[variant] || VARIANTS.storyboard;
  const BeatComp = beats[Math.min(beat, beats.length - 1)];
  const labels = {
    storyboard: '短剧分镜生成器预览',
    miniapp: '测试类小程序预览',
    thisSite: '本站预览',
    elementRef: 'Element Ref 插件预览',
    astraDiary: '群星日记应用预览',
    boxHotline: '见好就收游戏预览',
  };

  return (
    <CardFrame label={labels[variant]}>
      <BeatComp />
    </CardFrame>
  );
}
