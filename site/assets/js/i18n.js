/* DX-Compass 官网多语言：按浏览器系统语言自动切换，并允许手动覆盖
 * 页面 HTML 里保留中文，其它语言在运行时按原文匹配替换，因此禁用 JS 时仍能显示中文。
 */
(function () {
  'use strict';

  var STORE = 'dxcompass-site-lang';
  var SRC = 'zh';

  /* 同一个中文在不同位置译法不同时，按元素上的 data-i18n 精确指定 */
  var BY_KEY = {
    en: {
      'dial.prop': 'MUF · Kp'
    }
  };

  /* 含内联链接 / 代码的整段 HTML */
  var BY_HTML = {
    en: {
      'limits.note': 'Full details are in the <a href="https://github.com/BG7TVF/dx-compass#readme" target="_blank" rel="noreferrer">README</a> and the <a href="https://github.com/BG7TVF/dx-compass/tree/main/docs" target="_blank" rel="noreferrer">docs</a> folder in the repository.',
      'install.mirror': 'If GitHub is slow, use the Gitee mirror: <a href="https://gitee.com/fatman985KG/dx-compass/raw/main/bootstrap-gitee.sh" target="_blank" rel="noreferrer">bootstrap-gitee.sh</a> &mdash; same content, synced automatically.',
      'install.step2': 'The code lands in <code>/opt/dx-compass</code>; the interface and the wall display are registered as services and come back after a reboot.',
      'install.step3': 'Open <code>http://&lt;server-IP&gt;:5758/</code> and add the callsigns you want to watch. Before changing any setting, run <code>npm run auth:set</code> once to set the admin password.'
    }
  };

  /* 标题与分享信息 */
  var META = {
    en: {
      title: 'DX-Compass · a DX monitor that runs on your own server',
      'meta:description': 'DX-Compass runs inside your own network: spot data from dxwatch, RBN and PSKReporter in one place, QSOs followed from N1MM+, propagation, antenna control and a read-only wall display for everyone else.',
      'meta:og:title': 'DX-Compass · a DX monitor that runs on your own server',
      'meta:og:description': 'Spot, QSO, propagation and station gear in one interface, plus a read-only wall display. Install it on your own server.'
    }
  };

  /* 原文 -> 英文（原文即中文，因此 zh 直接用页面自带的 HTML） */
  var BY_TEXT = {
    en: {
      /* 导航与通用 */
      '跳到主要内容': 'Skip to main content',
      '界面': 'Interface',
      '大屏': 'Wall display',
      '使用须知': 'Limitations',
      '安装': 'Install',
      '关于': 'About',
      '在 GitHub 查看': 'View on GitHub',
      '快速开始': 'Get started',
      '一键部署': 'Install it',
      '复制': 'Copy',
      '已复制': 'Copied',
      '打开导航菜单': 'Open navigation menu',
      '关闭导航菜单': 'Close navigation menu',
      '切换界面语言': 'Switch site language',
      '回到顶部 ↑': 'Back to top ↑',

      /* hero */
      'SELF-HOSTED · DX 监测 · 竞赛现场': 'SELF-HOSTED · DX MONITORING · CONTEST FLOOR',
      '比赛的时候，': 'During a contest,',
      '一屏看清现场。': 'one screen tells you everything.',
      'DX-Compass 跑在你自己的服务器上。spot、QSO、传播、天线和功放都在同一套页面里，不用再开四五个网页来回切。': 'DX-Compass runs on a server you own. Spots, QSOs, propagation, antennas and amplifiers live in one interface, so you stop juggling four or five browser tabs.',
      '比赛和日常 DX 都能用，装完就能跑。': 'Built for contests, just as useful for everyday DXing.',
      'MIT 开源': 'MIT licensed',
      '跑在自己的机器上': 'Runs on your own hardware',
      '11 种界面语言': '11 interface languages',
      '3 路来源': '3 sources',
      '传播': 'Propagation',
      '天线 · 转子': 'Antennas & rotators',
      '自托管 · 现场投屏': 'Self-hosted · ready for the projector',

      /* 统计与数据源 */
      '路 Spot 来源': 'spot sources',
      '个工作视图': 'working views',
      '种界面语言': 'interface languages',
      '条命令装好': 'command to install',
      '数据来源': 'Data from',
      '都是公开数据源，不需要额外账号': 'public feeds, no extra accounts needed',

      /* 特性区 */
      '你能用的几块界面。': 'The screens you actually use.',
      '五个视图加一块大屏：看 spot、看 QSO、看传播、坐在席位上操作、管设备。下面写的是每块界面上实际能看到的东西。': 'Five views plus a wall display: spots, QSOs, propagation, the operator seat and station gear. Below is what each screen really shows.',
      '三个来源的 spot，': 'Spots from three sources,',
      '落在同一张地图上': 'on one map',
      'dxwatch、RBN 和 PSKReporter 的 spot 汇到一处，按你关心的呼号筛掉杂音，几个来源重复的会自动合掉。': 'Spots from dxwatch, RBN and PSKReporter arrive in one place, filtered down to the callsigns you care about, and duplicates across sources are merged.',
      '一格、四格、九格分屏，同时盯几个呼号': 'One, four or nine panels so you can watch several callsigns at once',
      '标记按频段着色，时间久了自己淡掉': 'Markers coloured by band, fading out as they age',
      'CW 和 DIGI 各有频段热力图': 'Separate band heat maps for CW and DIGI',
      '地图带晨昏线和夜面阴影，底图可选 OSM 或高德': 'Day/night terminator with shaded night side, OpenStreetMap or AMap basemap',
      '视觉示意 · 由项目内置海岸线数据生成': 'Illustration built from the coastline data shipped with the project',
      'N1MM 打完，': 'Log it in N1MM,',
      '这边就跟上': 'see it here right away',
      '接上本机的 N1MM+，QSO 直接落到地图上，分数、速率、谁在哪个台子上，都是实时的。': 'Point it at N1MM+ on the same machine and every QSO lands on the map, with score, rate and who is on which station updated live.',
      'RUN / S&P、频率、交换、波段、操作员都在一屏': 'RUN / S&P, frequency, exchange, band and operator on one screen',
      '双发、多发、移动台可以并列看': 'SO2R, multi-op and mobile stations side by side',
      '最近一小时的速率，按波段和按操作员分别统计': 'Rate over the last hour, broken down by band and by operator',
      '关掉页面、重启服务，之前的 QSO 还在': 'Close the page or restart the service and the QSOs are still there',
      '实际界面截图 · QSO 视图': 'Real screenshot · QSO view',
      '本机需运行 N1MM+': 'N1MM+ must run on this machine',
      '操作员座前的': 'Everything an operator',
      '那一屏': 'needs in front of them',
      '席位牌、下一步建议、波段占用、对手情况、地图、画面、转子和功放都在自己座位上，不用来回切窗口。': 'Seat nameplate, next-step advice, band claims, opponents, map, video, rotator and amplifier — all at the seat, no window switching.',
      '点地图就能把天线转过去': 'Click the map and the antenna turns that way',
      '频率被别的席位占了会提示': 'You get told when another seat already claims the frequency',
      '换天线时摄像头跟着切': 'Cameras follow the antenna you switch to',
      '数据不够时只说不知道，不硬给结论': 'When the data is thin it says so instead of guessing',
      '实际界面截图 · OP View': 'Real screenshot · OP view',
      '席位 · 地图 · 设备': 'Seat · map · gear',
      '传播情况': 'Propagation',
      '设备': 'DEVICES',
      '摊开在地图上看': 'laid out on the map',
      'MUF、空间天气、极光概率、云图叠在同一张地图上，也能直接查两个地方某个波段现在通不通。': 'MUF, space weather, aurora probability and cloud cover on one map, plus a direct check of whether two places can work a band right now.',
      '三种投影，看极地和看全球各选各的': 'Three projections, polar or world view as you prefer',
      'SFI、SSN、Kp、Bz 这些常用指数带最近走势': 'SFI, SSN, Kp and Bz with recent trend lines',
      '10 个 HF 波段在白天和夜间的条件': 'Conditions on 10 HF bands by day and by night',
      '点对点结果只是估算，界面上写明白了': 'Path results are an estimate, and the screen says so',
      '实际界面截图 · MUF 图层与覆盖地图': 'Real screenshot · MUF layers and coverage map',
      '天线、转子、功放，': 'Rotators, amplifiers',
      '一处管好': 'and antennas in one place',
      '转子、功放、天线切换、塔和摄像头都能接进来，在画布上把线连好，操作台里就能直接控制。': 'Add rotators, amplifiers, antenna switches, towers and cameras, wire them up on the canvas and control them from the console.',
      '转子支持 rotctld 和 GS-232，常见型号都覆盖': 'Rotators via rotctld or GS-232, common models covered',
      'Elecraft、SPE、ACOM 等功放可以接': 'Amplifiers from Elecraft, SPE, ACOM and others',
      '正在发射时不让切天线': 'Antenna switching is blocked while transmitting',
      '没接上的设备直接标未配置，不会假装成功': 'Missing gear is marked unconfigured instead of pretending to work',
      '实际界面截图 · 设备画布': 'Real screenshot · device canvas',
      '连线后即可控制': 'Wire it up, then control it',
      '给旁观的人，': 'For the people watching,',
      '一块只读屏': 'a screen they can’t touch',
      '大屏单独跑一个服务，只读数据、不做操作。人员、设备、覆盖、成绩、通联实况一次摆开，接上投影就能用。': 'The wall display is a separate service that only reads. Crew, gear, coverage, scores and live QSOs in one view, ready for the projector.',
      '只能看，改不了任何东西': 'Watch only — nothing on it can be changed',
      '不写数据库，也不下发设备指令': 'It writes no data and sends no device commands',
      '版面自适应，笔记本上打开也不乱': 'Layout adapts, so it still looks right on a laptop',
      '和主界面互相独立，关掉不影响比赛': 'Independent from the main interface, closing it changes nothing',
      '实际界面截图 · 只读大屏': 'Real screenshot · read-only wall display',
      '只读': 'Read-only',
      '语言与设置': 'LANGUAGE',
      '十一种语言，': 'Eleven languages,',
      '一套设置': 'one set of settings',
      '界面有 11 种语言，设置按分类放进几个页签，能搜索、能导出备份，也能按分类恢复默认。': 'The interface comes in 11 languages. Settings are grouped into tabs, searchable, exportable, and each group can be reset on its own.',
      '中、英、德、法、西、葡、俄、意、阿、韩、日': 'Chinese, English, German, French, Spanish, Portuguese, Russian, Italian, Arabic, Korean, Japanese',
      '设置能搜索、导出，也能恢复默认': 'Settings can be searched, exported and reset',
      '改设置、改设备要先登录管理员': 'Changing settings or gear needs an admin login',
      '密码加密存放': 'Passwords are stored hashed',
      '设置 · Settings': 'Settings',
      '11 种语言': '11 languages',
      '界面语言': 'Interface language',
      '设置页签': 'Setting tabs',
      '外观': 'Appearance',
      '地图': 'Map',
      '数据源': 'Data sources',
      '告警': 'Alerts',
      '比赛': 'Contest',
      '系统与备份': 'System & backup',
      '常用操作': 'Common actions',
      '搜索设置项': 'Search settings',
      '导出备份': 'Export',
      '导入': 'Import',
      '恢复默认': 'Reset to defaults',
      '界面示意 · 设置页': 'Illustration · settings page',

      /* 使用须知 */
      '先说清楚': 'Before you start',
      '它不做什么，': 'What it does not do,',
      '用之前该知道': 'and what to expect',
      '能力写在界面上，限制也摆在明面上。': 'The features are on screen, and so are the limits.',
      '装在自己机器上': 'Self-hosted, not shielded',
      '程序不会替你挡公网。建议只在本地网络里用，别把界面和大屏的端口直接映射到公网。': 'Nothing here protects you from the internet. Keep it on your local network and do not publish the ports.',
      '大屏真的只读': 'The wall display is read-only',
      '大屏只能看：改不了设置，也发不出转子或天线指令。': 'It can only read: no settings changes, no rotator or antenna commands.',
      '没核实的型号会标出来': 'Unverified models stay flagged',
      '资料没确认过的设备在列表里标为未验证；指令发出去但没得到确认，界面也照实显示。': 'Devices we could not verify are listed as unverified, and a command that gets no confirmation is shown as such.',
      '预测只是参考': 'Forecasts are a guide',
      '两地能不能通是估算出来的，不是 VOACAP 那种专业预测；样本不够时就写 unknown。': 'Path availability is an estimate, not a VOACAP-grade prediction, and it reports unknown when samples are thin.',
      '完整说明在': 'Full details are in the',

      /* 安装 */
      '开始使用': 'Get started',
      '一条命令，': 'One command,',
      '装在自己的服务器上': 'onto your own server',
      'Ubuntu 22.04 / 24.04，粘一行命令就开始：下载代码、装依赖、把界面和大屏注册成开机自启的服务。重复跑一次也没关系。': 'On Ubuntu 22.04 / 24.04, paste one line: it fetches the code, installs dependencies and registers the interface and wall display as services that start on boot. Running it again is safe.',
      'GitHub 慢的话用 Gitee 镜像：': 'If GitHub is slow, use the Gitee mirror:',
      '，内容一样，自动同步。': '— same content, synced automatically.',
      '准备环境': 'Prepare the machine',
      '一台跑 Ubuntu 的机器，内存 512MB 以上，放 SSD 更省心。没装 Node.js 的话脚本会一起装上。': 'Any Ubuntu box with 512MB of RAM or more; an SSD is nicer. If Node.js is missing, the script installs it.',
      '安装服务': 'Install the services',
      '代码放在': 'The code lands in',
      '，界面和大屏各自注册成服务，机器重启后自己起来。': '; the interface and the wall display are registered as services and start again after a reboot.',
      '首次配置': 'First run',
      '打开': 'Open',
      '，在设置里填要监测的呼号。第一次改设置前先跑': 'and add the callsigns you want to watch. Before changing settings, run',
      '设管理员密码。': 'once to set the admin password.',
      '512MB 内存起': '512MB RAM or more',
      '需要外网取数据': 'Internet access for the feeds',
      '看视频画面要装 ffmpeg': 'ffmpeg needed for video',
      'GitHub 主仓库': 'GitHub repository',
      '阅读完整 README': 'Read the full README',
      'Gitee 镜像': 'Gitee mirror',

      /* 关于与页脚 */
      '自己台子上': 'Made for the',
      '用的东西': 'station we actually run',
      '起因很实在：比赛时数据散在好几个网页里，来回切窗口太烦。DX-Compass 就是把它们放到一处，跑在自己的机器上，数据不外传。': 'It started from something simple: contest data scattered over several web pages, and constant window switching. DX-Compass puts it in one place, on your own machine, with the data staying local.',
      '以 MIT 协议开源。GitHub 是主仓库，Gitee 是自动镜像，更新只提交到 GitHub。': 'Open source under MIT. GitHub is the primary repository, Gitee is an automatic mirror, and updates only go to GitHub.',
      '“比赛的时候，谁都不想再多开一个网页。”': '“During a contest, nobody wants yet another browser tab.”',
      '跑在自己服务器上的 DX 监测与竞赛界面。数据留在本地，大屏可以直接投。': 'A DX monitoring and contest interface that runs on your own server. Data stays local, the wall display is projector-ready.',
      '产品': 'Product',
      '界面一览': 'Interface overview',
      '只读大屏': 'Read-only wall display',
      '安装方式': 'Installation',
      '资源': 'Resources',
      '设计文档': 'Design notes',
      '许可证': 'Licence',
      '界面截图来自项目实际运行页面，部分画面为视觉示意。': 'Screenshots come from the running project; a few panels are illustrative.',

      /* alt / aria */
      'DX-Compass 首页': 'DX-Compass home',
      '主导航': 'Main navigation',
      'Spot 分布与传播路径示意图': 'Illustration of spot distribution and propagation paths',
      'DX-Compass QSO 视图实际界面': 'DX-Compass QSO view, real interface',
      'DX-Compass OP View 操作台实际界面': 'DX-Compass OP view console, real interface',
      'DX-Compass 传播 MUF 图层与覆盖地图': 'DX-Compass propagation MUF layers and coverage map',
      'DX-Compass Devices 设备画布实际界面': 'DX-Compass device canvas, real interface',
      'DX-Compass 只读大屏版面': 'DX-Compass read-only wall display layout',
      '设置与语言界面示意': 'Illustration of the settings and language screen'
    }
  };

  var doc = document;
  var html = doc.documentElement;
  var norm = function (s) { return (s || '').replace(/\s+/g, ' ').trim(); };
  var records = [];
  var attrRecords = [];
  var htmlRecords = [];
  var scanned = false;
  var current = SRC;

  html.classList.add('i18n-boot');
  window.setTimeout(reveal, 1200);

  function detect() {
    var saved = '';
    try { saved = window.localStorage.getItem(STORE) || ''; } catch (e) { saved = ''; }
    if (saved === SRC || saved === 'en') return saved;
    var list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en'];
    for (var i = 0; i < list.length; i++) {
      var base = String(list[i]).toLowerCase().split('-')[0];
      if (base === SRC) return SRC;
      if (base === 'en') return 'en';
    }
    return 'en';
  }

  function scan() {
    if (scanned || !doc.body) return;
    scanned = true;

    var walker = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        var parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        var tag = parent.tagName.toLowerCase();
        if (tag === 'script' || tag === 'style' || tag === 'title') return NodeFilter.FILTER_REJECT;
        if (parent.closest('svg')) return NodeFilter.FILTER_REJECT;
        if (parent.closest('[data-i18n-skip]') || parent.closest('[data-i18n-html]') || parent.closest('[data-i18n]')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    while (walker.nextNode()) {
      var node = walker.currentNode;
      records.push({ node: node, orig: node.nodeValue, key: norm(node.nodeValue) });
    }

    var keyed = doc.querySelectorAll('[data-i18n]');
    for (var k = 0; k < keyed.length; k++) {
      var kel = keyed[k];
      var first = kel.firstChild;
      if (!first || first.nodeType !== 3) continue;
      records.push({ node: first, orig: first.nodeValue, key: null, el: kel, viaKey: true });
    }

    var selectors = '[alt],[aria-label],[title]';
    var nodes = doc.querySelectorAll(selectors);
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.closest('[data-i18n-skip]')) continue;
      ['alt', 'aria-label', 'title'].forEach(function (attr) {
        var v = el.getAttribute(attr);
        if (v && norm(v)) attrRecords.push({ el: el, attr: attr, orig: v, key: norm(v) });
      });
    }

    var withHtml = doc.querySelectorAll('[data-i18n-html]');
    for (var h = 0; h < withHtml.length; h++) {
      htmlRecords.push({ el: withHtml[h], key: withHtml[h].getAttribute('data-i18n-html'), orig: withHtml[h].innerHTML });
    }

    ['title', 'meta:description', 'meta:og:title', 'meta:og:description'].forEach(function (key) {
      if (key === 'title') { metaRecords.push({ key: key, orig: doc.title }); return; }
      var sep = key.indexOf(':');
      var sel = key.slice(0, sep), name = key.slice(sep + 1);
      var m = sel === 'meta' ? doc.querySelector('meta[name="' + name + '"],meta[property="' + name + '"]') : null;
      if (m) metaRecords.push({ key: key, el: m, orig: m.getAttribute('content') });
    });
  }

  var metaRecords = [];

  function pick(lang, key) {
    if (lang === SRC) return null;
    var table = BY_TEXT[lang];
    return table && Object.prototype.hasOwnProperty.call(table, key) ? table[key] : null;
  }

  function apply(lang) {
    scan();
    current = lang;
    var useEn = lang !== SRC;
    var table = useEn ? BY_TEXT.en : null;
    var keys = useEn ? BY_KEY.en : null;
    var htmlTable = useEn ? BY_HTML.en : null;

    for (var i = 0; i < records.length; i++) {
      var r = records[i];
      if (r.viaKey) {
        if (!useEn) { r.node.nodeValue = r.orig; continue; }
        var val = keys ? keys[r.el.getAttribute('data-i18n')] : null;
        if (val) r.node.nodeValue = val;
        continue;
      }
      if (!useEn) { r.node.nodeValue = r.orig; continue; }
      var out = table ? table[r.key] : null;
      if (out) r.node.nodeValue = out;
    }

    for (var a = 0; a < attrRecords.length; a++) {
      var ar = attrRecords[a];
      var av = useEn ? (table ? table[ar.key] : null) : null;
      if (useEn) { if (av) ar.el.setAttribute(ar.attr, av); }
      else ar.el.setAttribute(ar.attr, ar.orig);
    }

    for (var h = 0; h < htmlRecords.length; h++) {
      var hr = htmlRecords[h];
      var hv = useEn && htmlTable ? htmlTable[hr.key] : null;
      hr.el.innerHTML = hv || hr.orig;
    }

    for (var m = 0; m < metaRecords.length; m++) {
      var mr = metaRecords[m];
      var mv = useEn && META.en ? META.en[mr.key] : null;
      if (mr.key === 'title') { doc.title = mv || mr.orig; continue; }
      if (mr.el) mr.el.setAttribute('content', mv || mr.orig);
    }

    html.setAttribute('lang', useEn ? 'en' : 'zh-CN');
    updateToggles();
    reveal();
  }

  /* 语言切换按钮 */
  function updateToggles() {
    var btns = doc.querySelectorAll('.lang-toggle');
    for (var i = 0; i < btns.length; i++) {
      var label = btns[i].querySelector('span');
      var next = current === SRC ? 'en' : SRC;
      if (label) label.textContent = next === 'en' ? 'English' : '中文';
      btns[i].setAttribute('aria-label', current === SRC ? '切换界面语言' : 'Switch site language');
      btns[i].setAttribute('data-lang', current);
      btns[i].setAttribute('aria-pressed', current === SRC ? 'false' : 'true');
    }
  }

  function bindToggles() {
    var btns = doc.querySelectorAll('.lang-toggle');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        var next = current === SRC ? 'en' : SRC;
        try { window.localStorage.setItem(STORE, next); } catch (e) {}
        apply(next);
      });
    }
  }

  function reveal() {
    html.classList.remove('i18n-boot');
    html.classList.add('i18n-ready');
  }

  function start() {
    apply(detect());
    bindToggles();
  }

  if (doc.readyState === 'loading') {
    doc.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }

  /* 供 main.js 使用：把界面里动态生成的中文按当前语言翻译 */
  window.DXC_I18N = {
    lang: function () { return current; },
    set: function (lang) {
      try { window.localStorage.setItem(STORE, lang); } catch (e) {}
      apply(lang);
    },
    t: function (zh) {
      if (current === SRC) return zh;
      var out = BY_TEXT.en ? BY_TEXT.en[norm(zh)] : null;
      return out || zh;
    },
    resolve: function (el, zhText) {
      /* 元素文本由 JS 改写后，按当前语言重新赋值 */
      if (!el) return;
      el.textContent = this.t(zhText);
    }
  };
})();
