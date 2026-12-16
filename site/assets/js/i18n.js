/* DX-Compass 官网多语言：按浏览器系统语言自动切换，并允许手动覆盖
 * 页面 HTML 里保留中文，其它语言在运行时按原文匹配替换，因此禁用 JS 时仍能显示中文。
 */
(function () {
  'use strict';

  var STORE = 'dxcompass-site-lang';
  var SRC = 'zh';

  /* 含内联链接 / 代码的整段 HTML */
  var BY_HTML = {
    en: {
      'limits.note': 'Full details are in the <a href="https://github.com/BG7TVF/dx-compass/blob/main/README.md" target="_blank" rel="noreferrer">README</a> and the <a href="https://github.com/BG7TVF/dx-compass/tree/main/docs" target="_blank" rel="noreferrer">docs</a> folder in the repository.',
      'install.mirror': 'If GitHub is slow, use the Gitee mirror: <a href="https://gitee.com/fatman985KG/dx-compass/raw/main/bootstrap-gitee.sh" target="_blank" rel="noreferrer">bootstrap-gitee.sh</a> — same content, synced automatically.',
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
      'meta:og:description': 'Spots and QSOs on one screen, with propagation maps and station gear alongside, plus a read-only wall display for everyone else. Install it on your own server.'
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
      '复制': 'Copy',
      '已复制': 'Copied',
      '打开导航菜单': 'Open navigation menu',
      '关闭导航菜单': 'Close navigation menu',
      '回到顶部': 'Back to top',

      /* hero */
      '比赛的时候，': 'During a contest, ',
      '一屏看清现场。': 'one screen shows the whole station.',
      'DX-Compass 跑在你自己的服务器上。spot 和 QSO 落在同一套页面里，传播图、天线和功放的控制也在一起，不用再开四五个网页来回切。':
        'DX-Compass runs on a server you own. Spots and QSOs sit in one set of pages, with the propagation maps, antenna control and amplifiers alongside, so you stop juggling four or five browser tabs.',
      '看怎么装': 'See how to install',
      '路 Spot 来源': 'spot sources',
      '个工作视图': 'working views',
      '种界面语言': 'interface languages',
      '类设备接入': 'device types',

      /* 界面一览 */
      '你能用的几块界面。': 'The screens you actually use.',
      '八个视图加一块大屏：从看 spot、记 QSO 到传播和席位操作，设备接入和日志同步也在这几块里。下面写的是每块界面上实际能看到的东西。':
        'Eight views plus a wall display: from spotting and logging QSOs to propagation and the operator seat, with device access and log sync among them. Below is what each screen really shows.',
      '三个来源的 spot，落在同一张地图上': 'Spots from three sources, on one map',
      'dxwatch、RBN 和 PSKReporter 的 spot 汇到一处，按你关心的呼号筛掉杂音，几个来源重复的会自动合掉。':
        'Spots from dxwatch, RBN and PSKReporter arrive in one place, narrowed to the callsigns you care about, and duplicates across sources are merged.',
      '一格、四格、九格分屏，同时盯几个呼号': 'One, four or nine panels so you can watch several callsigns at once',
      '标记按波段着色，时间久了自己淡掉': 'Markers coloured by band, fading out as they age',
      'CW 和 DIGI 各有波段热力图': 'Separate band heat maps for CW and DIGI',
      '地图带晨昏线和夜面阴影，底图可选 OSM 或高德': 'Day/night terminator with a shaded night side, OpenStreetMap or AMap basemap',
      '示意图，底图由项目内置海岸线数据生成': 'Illustration; the basemap comes from the coastline data shipped with the project',
      'N1MM 打完，这边就跟上': 'Log it in N1MM, see it here right away',
      '接上本机的 N1MM+，QSO 直接落到地图上，分数、速率、谁在哪个台子上，都是实时的。':
        'Point it at N1MM+ on the same machine and every QSO lands on the map, with score, rate and who is on which station updated live.',
      'RUN / S&P、频率、交换、波段、操作员都在一屏': 'RUN / S&P, frequency, exchange, band and operator on one screen',
      '双发、多操作员和移动台可以并列看': 'SO2R, multi-operator and mobile stations side by side',
      '最近一小时的速率，按波段和按操作员分别统计': 'Rate over the last hour, broken down by band and by operator',
      '关掉页面、重启服务，之前的 QSO 还在': 'Close the page or restart the service and the QSOs are still there',
      '操作员座前的那一屏': 'The screen in front of the operator',
      '席位牌、波段占用和对手情况，下一步建议和地图、摄像头画面，还有旋转器与功放的控制，都摆在操作员自己座位上，不用来回切窗口。':
        'Nameplate, band claims and running opponents, then next-step advice, the map and the camera feeds, plus rotator and amplifier control — all at the operator seat, no window switching.',
      '点地图就能把天线转过去': 'Click the map and the antenna turns that way',
      '频率被别的席位占了会提示': 'You are told when another seat already claims the frequency',
      '换天线时摄像头跟着切': 'Cameras follow the antenna you switch to',
      '数据不够时只说不知道，不硬给结论': 'When the data is thin it says so instead of guessing',
      '传播情况摊开在地图上看': 'Propagation laid out on the map',
      'MUF 之外，空间天气、极光概率和云图都叠在同一张地图上，也能直接查两个地方某个波段现在通不通。':
        'Beyond MUF, space weather, aurora probability and cloud cover all sit on the same map, plus a direct check of whether two places can work a band right now.',
      '三种投影，看极地和看全球各选各的': 'Three projections — polar or world view, as you prefer',
      'SFI、SSN、Kp、Bz 这些常用指数带最近走势': 'SFI, SSN, Kp and Bz with recent trend lines',
      '10 个 HF 波段在白天和夜间的条件': 'Conditions on 10 HF bands by day and by night',
      '点对点结果只是估算，界面上写明白了': 'Path results are an estimate, and the screen says so',
      '天线、旋转器、功放，一处管好': 'Antennas, rotators and amplifiers in one place',
      '旋转器和功放接进来，天线切换器、塔和摄像头也接进来，在画布上把线连好，操作台里就能直接控制。':
        'Add rotators and amplifiers, antenna switches, towers and cameras, wire them up on the canvas and control them from the console.',
      '旋转器支持 rotctld 和 GS-232，也留了自己定义接入方式的口子': 'Rotators over rotctld or GS-232, with a hook for your own protocol',
      'Elecraft、SPE、ACOM 等功放可以接': 'Elecraft, SPE, ACOM and similar amplifiers',
      '正在发射时不让切天线': 'Antenna switching is blocked while transmitting',
      '没接上的设备直接标未配置，不会假装成功': 'Gear that is not connected shows as unconfigured instead of pretending to work',
      '给旁观的人，一块只读屏': 'A read-only screen for everyone else',
      '大屏单独跑一个服务，只读数据、不做操作。人员和设备、覆盖和成绩，再加上通联实况，一次摆开，接上投影就能用。':
        'The wall display runs as its own service on read-only data, with no controls. People and gear, coverage and scores, plus live contacts on one board, ready for a projector.',
      '只能看，改不了任何东西': 'View only — nothing can be changed from it',
      '不写数据库，也不下发设备指令': 'It writes no database and sends no device commands',
      '按设计尺寸等比缩放，笔记本上打开也不乱': 'Scales proportionally from its design size, so it stays tidy on a laptop',
      '需要主服务先跑起来，关掉不影响比赛': 'It needs the main service running; switching it off never affects the contest',
      '日志、同步与更新': 'Logs, sync and updates',
      'ADIF 文件可以导入，通联记录能补进地图': 'Import ADIF files and backfill the map from logged QSOs',
      'ClubLog、HRDLOG、eQSL、LoTW 可以直接往上同步': 'Sync straight to ClubLog, HRDLOG, eQSL and LoTW',
      'LoTW 用证书签名上传，不用另外挂 TQSL': 'LoTW uploads are signed with your certificate, so no TQSL is needed',
      '设置页能检查新版本，也能退回上一个版本': 'Check for a new release from the settings screen, and roll back if needed',
      '界面有 11 种语言，设置能搜索、导出备份': '11 interface languages, searchable settings and config export',
      '谁改了什么、指令有没有回应，都记在本地，保留 14 天':
        'Who changed what and whether a command was answered is logged locally and kept for 14 days',

      /* 使用须知 */
      '它不做什么，用之前该知道': 'What it does not do — worth knowing first',
      '能力写在界面上，限制也摆在明面上。': 'The features are on screen, and so are the limits.',
      '装在自己机器上': 'Runs on your own machine',
      '程序不会替你挡公网。建议只在本地网络里用，别把界面和大屏的端口直接映射到公网。':
        'The software does not shield you from the internet. Keep it on the local network and do not map the interface or wall display ports straight to the public internet.',
      '大屏真的只读': 'The wall display really is read-only',
      '大屏只能看，改不了设置，也发不出旋转器或天线指令。': 'It only shows data: no settings changes, no rotator or antenna commands.',
      '没核实的型号会标出来': 'Unverified models are labelled',
      '资料没确认过的设备在列表里标为未验证。指令发出去但没得到确认，界面也照实显示。':
        'Gear whose documentation was not confirmed is listed as unverified, and a command that gets no acknowledgement is shown that way.',
      '预测只是参考': 'Forecasts are only a guide',
      '两地能不能通是估算出来的，不是 VOACAP 那种专业预测。样本不够时就写 unknown。':
        'Whether two places can work each other is estimated, not a VOACAP-grade prediction; with too few samples it reports unknown.',

      /* 安装 */
      '一条命令，装在自己的服务器上': 'One command, onto your own server',
      'Ubuntu 22.04 / 24.04，粘一行命令就开始：下载代码、装依赖、把界面和大屏注册成开机自启的服务。重复跑一次也没关系。':
        'Ubuntu 22.04 / 24.04 — paste one line and it downloads the code, installs the dependencies and registers the interface and the wall display as services that start on boot. Running it twice is fine.',
      '准备环境': 'Prepare the machine',
      '一台跑 Ubuntu 的机器，内存 2GB 以上，4GB 更稳，放 SSD 省心。没装 Node.js 的话脚本会一起装上。':
        'A machine running Ubuntu with at least 2GB of memory — 4GB is steadier — and an SSD if you can. The script installs Node.js when it is missing.',
      '安装服务': 'Install the services',
      '首次配置': 'First-time setup',
      '阅读完整 README': 'Read the full README',
      'Gitee 镜像': 'Gitee mirror',

      /* 关于 */
      '自己台子上用的东西': 'Built for our own station',
      '起因是比赛时数据散在好几个网页里，来回切窗口太烦。DX-Compass 就是把它们放到一处，跑在自己的机器上，数据不外传。':
        'The reason is plain: during a contest the data was scattered over several web pages and switching between them got in the way. DX-Compass puts it in one place, on our own hardware, with the data staying local.',
      '以 MIT 协议开源。GitHub 是主仓库，Gitee 是自动镜像，更新只提交到 GitHub。':
        'Open source under the MIT licence. GitHub is the main repository, Gitee is an automatic mirror, and updates are committed only to GitHub.',
      '比赛的时候，谁都不想再多开一个网页。': 'During a contest, nobody wants to open one more web page.',
      '数据来源': 'Data sources',

      /* 页脚 */
      '跑在自己服务器上的 DX 监测与竞赛界面。数据留在本地，大屏可以直接投。':
        'A DX monitoring and contest interface that runs on your own server. The data stays local, and the wall display is projector-ready.',
      '产品': 'Product',
      '界面一览': 'Interface overview',
      '只读大屏': 'Read-only wall display',
      '安装方式': 'Installation',
      '资源': 'Resources',
      'GitHub 主仓库': 'GitHub repository',
      '设计文档': 'Design notes',
      '许可证': 'Licence',
      '数据源': 'Data sources',
      'DX-Compass · 界面截图来自项目实际运行页面，部分画面为视觉示意。':
        'DX-Compass · screenshots come from the running project; one panel is an illustration.',

      /* alt / aria */
      'DX-Compass 首页': 'DX-Compass home',
      '主导航': 'Main navigation',
      'DX-Compass OP View 操作台实际界面': 'DX-Compass OP view console, real interface',
      'DX-Compass OP 视图实际操作界面': 'DX-Compass OP view, real interface',
      'Spot 分布与传播路径示意图': 'Illustration of spot distribution and propagation paths',
      'DX-Compass QSO 视图实际界面': 'DX-Compass QSO view, real interface',
      'DX-Compass 传播 MUF 图层与覆盖地图': 'DX-Compass propagation MUF layers and coverage map',
      'DX-Compass 设备画布实际界面': 'DX-Compass device canvas, real interface',
      'DX-Compass 只读大屏版面': 'DX-Compass read-only wall display layout'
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
        if (parent.closest('[data-i18n-skip]') || parent.closest('[data-i18n-html]')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    while (walker.nextNode()) {
      var node = walker.currentNode;
      records.push({ node: node, orig: node.nodeValue, key: norm(node.nodeValue) });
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

  function apply(lang) {
    scan();
    current = lang;
    var useEn = lang !== SRC;
    var table = useEn ? BY_TEXT.en : null;
    var htmlTable = useEn ? BY_HTML.en : null;

    for (var i = 0; i < records.length; i++) {
      var r = records[i];
      if (!useEn) { r.node.nodeValue = r.orig; continue; }
      var out = table ? table[r.key] : null;
      if (out) r.node.nodeValue = out;
    }

    for (var a = 0; a < attrRecords.length; a++) {
      var ar = attrRecords[a];
      var av = useEn && table ? table[ar.key] : null;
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
    }
  };
})();
