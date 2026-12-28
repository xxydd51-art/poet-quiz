/* 诗人测验站 · 主逻辑 */
(function () {
  'use strict';

  const DIMS = window.DIMENSIONS;
  const KEYS = DIMS.map(d => d.key);
  const QS = window.QUESTIONS;
  const POETS = window.POETS;
  const E = window.Engine;

  const $ = id => document.getElementById(id);
  const state = {
    idx: 0,
    order: [],       // 本轮题目顺序（存原始 QS 索引）
    optOrder: [],    // 每道原始题对应的选项展示顺序（存原始 options 索引）
    answers: new Array(QS.length).fill(null),
    result: null,
    visitStack: [],  // 跳转历史，供「返回」使用（{ answers, screen }）
    galleryReturn: 'scr-result'
  };

  let pickTimer = null;
  let isTransitioning = false;
  let portraitsLoading = false;
  let portraitsReady = Boolean(window.PORTRAIT_DATA);

  /* ---------- 按需加载画像数据（不阻塞首屏渲染） ---------- */
  function loadPortraits(onReady) {
    if (window.PORTRAIT_DATA) {
      portraitsReady = true;
      if (onReady) onReady();
      return;
    }
    if (portraitsLoading) {
      if (onReady) {
        const el = document.querySelector('script[data-portraits]');
        if (el) el.addEventListener('load', onReady, { once: true });
      }
      return;
    }
    portraitsLoading = true;
    const s = document.createElement('script');
    s.src = 'js/portraits.js';
    s.async = true;
    s.dataset.portraits = '1';
    s.addEventListener('load', () => {
      portraitsReady = true;
      portraitsLoading = false;
      if (onReady) onReady();
      // 若用户已停在结果页，自动补上画像
      if (state.result && $('scr-result').classList.contains('active')) {
        applyPortrait(state.result.top.poet);
      }
    });
    s.addEventListener('error', () => {
      portraitsLoading = false;
    });
    document.head.appendChild(s);
  }

  /* ---------- 洗牌：题目维度交错 + 选项随机排序 ---------- */
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function buildSessionOrder() {
    // 按维度分组，轮询抽取两轮，避免同一维度两道题紧挨着出现
    const groups = {};
    QS.forEach((q, i) => {
      const key = q.axis || 'other';
      if (!groups[key]) groups[key] = [];
      groups[key].push(i);
    });
    const keys = shuffle(Object.keys(groups));
    keys.forEach(k => { groups[k] = shuffle(groups[k]); });

    const order = [];
    let added = true;
    let round = 0;
    while (added) {
      added = false;
      const roundKeys = round === 0 ? keys : shuffle(keys);
      roundKeys.forEach(k => {
        if (groups[k][round] !== undefined) {
          order.push(groups[k][round]);
          added = true;
        }
      });
      round++;
    }

    state.order = order;
    state.optOrder = QS.map(q => shuffle(q.options.map((_, i) => i)));
  }

  function ensureOrder() {
    if (state.order.length !== QS.length) {
      state.order = QS.map((_, i) => i);
      state.optOrder = QS.map(q => q.options.map((_, i) => i));
    }
  }

  /* ---------- 切屏 ---------- */
  function show(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    $(id).classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ---------- 换肤 ---------- */
  function applySkin(layer) {
    const cls = 'skin-' + layer;
    const skin = $('skin');
    skin.classList.remove('skin-classical', 'skin-modern', 'skin-foreign');
    skin.classList.add(cls);
    // 同步到 body，防止宽屏两侧露出白边
    document.body.classList.remove('skin-classical', 'skin-modern', 'skin-foreign');
    document.body.classList.add(cls);
  }

  /* ---------- 答题 ---------- */
  const OPT_MARKS = ['甲', '乙', '丙', '丁'];
  const CN_NUMS = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十',
    '十一', '十二', '十三', '十四', '十五', '十六'];

  function toCnTitle(num) {
    const label = CN_NUMS[num] || String(num);
    return `第 ${label} 题`;
  }

  function renderQ() {
    ensureOrder();
    isTransitioning = false;
    const qIdx = state.order[state.idx];
    const q = QS[qIdx];
    const optMap = state.optOrder[qIdx];
    const pct = ((state.idx + 1) / QS.length * 100) + '%';

    $('curNo').textContent = state.idx + 1;
    $('progFill').style.width = pct;
    const dot = $('progDot');
    if (dot) dot.style.left = pct;
    const eyebrow = $('qEyebrow');
    if (eyebrow) eyebrow.textContent = toCnTitle(state.idx + 1);

    $('qText').textContent = q.q;
    $('btnBack').style.visibility = state.idx === 0 ? 'hidden' : 'visible';
    $('btnBack').disabled = state.idx === 0;

    const picked = state.answers[qIdx];
    const box = $('qOpts');
    box.innerHTML = '';

    optMap.forEach((origIdx, dispIdx) => {
      const o = q.options[origIdx];
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'q-opt' + (picked === origIdx ? ' picked' : '');

      const mark = document.createElement('span');
      mark.className = 'opt-mark';
      mark.textContent = OPT_MARKS[dispIdx] || String(dispIdx + 1);

      const text = document.createElement('span');
      text.className = 'opt-text';
      text.textContent = o.t;

      const stamp = document.createElement('span');
      stamp.className = 'opt-stamp';
      stamp.setAttribute('aria-hidden', 'true');
      stamp.textContent = '选';

      b.appendChild(mark);
      b.appendChild(text);
      b.appendChild(stamp);
      b.addEventListener('click', () => pick(dispIdx));
      box.appendChild(b);
    });

    // 轻柔的纸笺切题入场动效
    const card = $('quizCard');
    if (card) {
      card.classList.remove('q-enter');
      void card.offsetWidth;
      card.classList.add('q-enter');
    }
  }

  function pick(dispIdx) {
    if (isTransitioning) return;
    ensureOrder();
    const qIdx = state.order[state.idx];
    const optMap = state.optOrder[qIdx];
    if (dispIdx < 0 || dispIdx >= optMap.length) return;

    const origIdx = optMap[dispIdx];
    state.answers[qIdx] = origIdx;
    isTransitioning = true;

    const all = $('qOpts').querySelectorAll('.q-opt');
    all.forEach((el, k) => el.classList.toggle('picked', k === dispIdx));

    clearTimeout(pickTimer);
    pickTimer = setTimeout(() => {
      pickTimer = null;
      if (state.idx < QS.length - 1) {
        state.idx++;
        renderQ();
      } else {
        isTransitioning = false;
        finish();
      }
    }, 260);
  }

  /* ---------- 雷达图 ---------- */
  function drawRadar(pcts) {
    const svg = $('radar');
    const cx = 120, cy = 120, R = 76;
    const n = KEYS.length;
    const pt = (i, ratio) => {
      const ang = -Math.PI / 2 + i * 2 * Math.PI / n;
      return [cx + Math.cos(ang) * R * ratio, cy + Math.sin(ang) * R * ratio];
    };

    let h = '';

    // 网格
    [0.25, 0.5, 0.75, 1].forEach(r => {
      const pts = KEYS.map((_, i) => pt(i, r).join(',')).join(' ');
      h += `<polygon points="${pts}" fill="none" stroke="currentColor" stroke-opacity=".13" stroke-width="1"/>`;
    });
    // 轴线
    KEYS.forEach((_, i) => {
      const [x, y] = pt(i, 1);
      h += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="currentColor" stroke-opacity=".1" stroke-width="1"/>`;
    });

    // 数据面
    const dpts = KEYS.map((k, i) => pt(i, Math.max(pcts[k] / 100, 0.14)).join(',')).join(' ');
    h += `<polygon points="${dpts}" fill="currentColor" fill-opacity=".16" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-opacity=".85"/>`;

    // 顶点
    KEYS.forEach((k, i) => {
      const [x, y] = pt(i, Math.max(pcts[k] / 100, 0.14));
      h += `<circle cx="${x}" cy="${y}" r="2.4" fill="currentColor" fill-opacity=".9"/>`;
    });

    // 标签
    KEYS.forEach((k, i) => {
      const [x, y] = pt(i, 1.24);
      h += `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle"
        font-size="10" fill="currentColor" fill-opacity=".62" font-family="inherit">${DIMS[i].name}</text>`;
    });

    svg.innerHTML = h;
  }

  /* ---------- 维度条 ---------- */
  function renderDims(pcts) {
    // 每行：名字 + 条 + 分数，名字下面挂一句白话解释
    $('dimList').innerHTML = DIMS.map(d => `
      <div class="dim-row" data-key="${d.key}">
        <div class="dim-head">
          <span class="dn">${d.name}</span>
          <span class="dv">${Math.round(pcts[d.key])}</span>
        </div>
        <span class="dt"><i data-w="${Math.round(pcts[d.key])}"></i></span>
        <span class="db">${d.brief}</span>
      </div>`).join('');

    // 点开看诗学术语
    $('dimList').querySelectorAll('.dim-row').forEach(row => {
      row.addEventListener('click', () => {
        const d = DIMS.find(x => x.key === row.dataset.key);
        showPop(d.name, d.term);
      });
    });

    // 图例：四组对立，只说明"两两成对"这个关系，具体解释上面每行已有
    const pairs = [
      { a: 'rushi', b: 'chushi', label: '出发点' },
      { a: 'xionghun', b: 'youwei', label: '如何触笔' },
      { a: 'qingre', b: 'lileng', label: '情亦或脑' },
      { a: 'shoulv', b: 'poge', label: '守或破' }
    ];

    $('dimLegend').innerHTML = pairs.map(p => {
      const da = DIMS.find(x => x.key === p.a);
      const db = DIMS.find(x => x.key === p.b);
      return `<div class="legend-row">
        <span class="legend-label">${p.label}</span>
        <span class="legend-text">${da.name} ⇄ ${db.name}</span>
      </div>`;
    }).join('');

    requestAnimationFrame(() => {
      setTimeout(() => {
        $('dimList').querySelectorAll('.dt i').forEach(el => {
          el.style.width = el.dataset.w + '%';
        });
      }, 80);
    });
  }

  let popTimer = null;
  function showPop(title, text) {
    let pop = document.querySelector('.dim-pop');
    if (!pop) {
      pop = document.createElement('div');
      pop.className = 'dim-pop';
      // 必须挂在 #skin 内，否则 .skin-classical / .skin-modern / .skin-foreign 选择器无法匹配
      $('skin').appendChild(pop);
    }
    pop.innerHTML = `<b>${title}</b>${text}`;
    pop.classList.add('show');
    clearTimeout(popTimer);
    popTimer = setTimeout(() => pop.classList.remove('show'), 4200);
  }

  /* ---------- 渲染画像 ---------- */
  function applyPortrait(p) {
    const img = $('resImg');
    img.alt = p.name;
    // 先把上一次的 onerror/onload 解掉，避免跳转时旧处理器误隐藏新图
    img.onerror = null;
    img.onload = null;

    const DATA = window.PORTRAIT_DATA;
    if (DATA && DATA[p.id]) {
      img.src = DATA[p.id];
      img.style.display = 'block';
    } else if (!portraitsReady) {
      // 画像脚本仍在后台加载，完成后回调补上
      img.style.display = 'none';
      loadPortraits();
      return;
    } else {
      img.src = 'img/' + p.id + '.jpg';
    }
    img.onerror = function () { this.style.display = 'none'; };
    img.onload = function () { this.style.display = 'block'; };
  }

  /* ---------- 结果 ---------- */
  function finish() {
    const r = E.rank(state.answers);
    state.result = r;

    const p = r.top.poet;
    const layer = p.layer;

    // 换肤
    applySkin(layer);

    // 基础信息
    $('resName').textContent = p.name;
    $('resEra').textContent = p.era;
    $('resEn').textContent = p.en || '';

    // 时间刻度：你和 TA 差多少年（按创作盛期算，避免拿生年硬比显得荒谬）
    $('resSpan').textContent = timeSpan(p);

    // 标签：古典「汝」，现代「先生」，外国英文
    const labelMap = {
      classical: '汝似',
      modern: '先生似',
      foreign: 'YOU ARE'
    };
    $('resLabel').textContent = labelMap[layer] || '你像';

    // 画像：30位现已全部换成公有领域真图（古画/古籍书影/作者像/意象画），
    // 统一处理成 3:4 宣纸画片，一律走装裱样式，装裱配色随皮肤走
    const box = document.querySelector('.res-portrait');
    box.classList.remove('is-card');
    box.classList.add('is-photo');
    applyPortrait(p);

    // 诗句：每位诗人都显示，保证一律有例子诗句。
    // 外国诗：上面原文、下面中文译文；中文诗：直接一句。
    // 排版卡上虽也印了诗句（设计元素），这里单独清楚列出便于阅读。
    const verseBox = document.querySelector('.res-verse');
    let verseHtml = '';
    if (p.verseCn) {
      verseHtml = `<p class="verse-orig">${p.verse}</p><p class="verse-trans">${p.verseCn}</p>`;
    } else {
      verseHtml = `<p>${p.verse}</p>`;
    }
    $('resVerse').innerHTML = verseHtml;
    $('resVerseSrc').textContent = p.verseSrc;
    verseBox.style.display = '';

    // 诗人亲口说的话：见 voices.js。缺了退回老的 persona / advice，保证不空白
    const V = (window.POET_VOICES || {})[p.id] || {};
    const seeText = V.see || p.persona;
    const sayText = V.say || p.advice;

    // 两块标题：外国层英文在上、中文在下；中文层只用中文
    const isForeign = layer === 'foreign';
    const seeTitle = $('blkSeeTitle');
    const sayTitle = $('blkSayTitle');
    if (isForeign) {
      seeTitle.innerHTML = 'How TA Sees You<span class="blk-title-cn">TA 眼里的你</span>';
      sayTitle.innerHTML = 'If TA Met You, TA Would Say<span class="blk-title-cn">TA 若见了你，会说</span>';
    } else {
      seeTitle.textContent = 'TA 眼里的你';
      sayTitle.textContent = 'TA 若见了你，会说';
    }

    // 正文：外国层有原文就原文在上、中文在下（同字号）；中文层直接一段
    // 原文用诗人母语：英/法/德/西/俄/孟加拉，不全用英文
    // 俄语、孟加拉文字面高度比中文小，挂个 class 让 CSS 补字号
    const SCRIPT_CLASS = { pushkin: 'is-ru', tagore: 'is-bn' };
    const scriptCls = SCRIPT_CLASS[p.id] ? ' ' + SCRIPT_CLASS[p.id] : '';
    function voiceHtml(zh, orig) {
      const body = zh.replace(/\n/g, '<br>');
      if (isForeign && orig) {
        return `<span class="voice-orig${scriptCls}">${orig.replace(/\n/g, '<br>')}</span>` +
               `<span class="voice-zh">${body}</span>`;
      }
      return body;
    }
    $('resPersona').innerHTML = voiceHtml(seeText, V.seeOrig);
    $('resTags').innerHTML = p.tags.map(t => `<span class="res-tag">${t}</span>`).join('');
    $('resAdvice').innerHTML = voiceHtml(sayText, V.sayOrig);

    // 雷达与维度
    const pcts = r.percentiles;
    requestAnimationFrame(() => {
      drawRadar(pcts);
      renderDims(pcts);
    });

    // 并排两块：知音 / 对立
    // 这两块允许跨层（"异代同频"本来就是跨时代的对照），
    // 但跨层时要在名字下标注时代，否则"似汝者 拜伦"读着会怪
    const kindred = r.kindred.poet;
    const other = r.opposite.poet;

    const pairLabel = {
      classical: { k: '似汝者', o: '非汝者', kSub: '', oSub: '' },
      modern: { k: '与先生同此心', o: '与先生异此心', kSub: '', oSub: '' },
      foreign: { k: 'THE KINDRED', o: 'THE OTHER', kSub: '同此心者', oSub: '异此心者' }
    }[layer];

    const layerTag = { classical: '中国古典', modern: '中国现当代', foreign: '外国' };

    // 主结果是这层，配的是另一层 → 加标注
    const mark = (poet) => poet.layer !== layer
      ? `${poet.era}　${layerTag[poet.layer]}`
      : (poet.era || '');

    $('kindredLabel').innerHTML = pairLabel.k +
      (pairLabel.kSub ? `<br><small>${pairLabel.kSub}</small>` : '');
    $('kindredName').textContent = kindred.name;
    $('kindredEn').textContent = kindred.en || '';
    $('kindredEra').textContent = mark(kindred);

    $('otherLabel').innerHTML = pairLabel.o +
      (pairLabel.oSub ? `<br><small>${pairLabel.oSub}</small>` : '');
    $('otherName').textContent = other.name;
    $('otherEn').textContent = other.en || '';
    $('otherEra').textContent = mark(other);

    // 两块可点击 → 跳到那位诗人的结果页
    const ANSWERS = window.POET_ANSWERS || {};
    function bindJump(card, target) {
      card.classList.add('pair-jump');
      card.style.cursor = 'pointer';
      card.onclick = function () {
        const picks = ANSWERS[target.id] || ANSWERS[target];
        if (!picks) return;
        state.visitStack.push({ answers: state.answers.slice(), screen: 'scr-result' });
        state.answers = picks.slice();
        showVisitHint(target.name, '返回你的结果');
        finish();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      };
    }
    bindJump($('cardKindred'), kindred);
    bindJump($('cardOther'), other);

    show('scr-result');
  }

  /* ---------- 跳转提示条 ---------- */
  function showVisitHint(name, backLabel) {
    let bar = document.getElementById('visitBar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'visitBar';
      bar.className = 'visit-bar';
      document.getElementById('scr-result').insertBefore(bar, document.querySelector('.result-wrap'));
      bar.addEventListener('click', backFromVisit);
    }
    const label = backLabel || '返回';
    bar.innerHTML = `<span>正在看 ${name} · 点此${label}</span>`;
    bar.style.display = 'block';
  }

  function hideVisitHint() {
    const bar = document.getElementById('visitBar');
    if (bar) bar.style.display = 'none';
  }

  function backFromVisit() {
    if (!state.visitStack.length) return;
    const prev = state.visitStack.pop();
    state.answers = prev.answers;
    if (!state.visitStack.length) hideVisitHint();
    if (prev.screen === 'scr-intro') {
      applySkin('classical');
      show('scr-intro');
      return;
    }
    finish();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ---------- 全部诗人图鉴 ---------- */
  function buildGallery() {
    const grid = $('galleryGrid');
    if (!grid) return;

    // 按三层分组，动态统计数量，纯文字排版（避免首屏加载大图）
    const groups = [
      { key: 'classical', label: '中国古典' },
      { key: 'modern', label: '中国现当代' },
      { key: 'foreign', label: '外国' }
    ];

    grid.innerHTML = groups.map(g => {
      const list = POETS.filter(p => p.layer === g.key);
      const items = list.map(p => `
        <div class="gallery-item layer-${g.key}" data-id="${p.id}">
          <div class="gi-name">${p.name}</div>
          <div class="gi-verse">${p.verseCn || p.verse}</div>
          <div class="gi-era">${p.era || ''}</div>
        </div>`).join('');
      return `
        <div class="gallery-group">
          <div class="gallery-group-head"><span>${g.label}</span><small>${list.length} 位</small></div>
          <div class="gallery-group-grid">${items}</div>
        </div>`;
    }).join('');

    grid.querySelectorAll('.gallery-item').forEach(item => {
      item.addEventListener('click', () => {
        const id = item.dataset.id;
        const picks = (window.POET_ANSWERS || {})[id];
        if (!picks) return;
        loadPortraits();
        const fromIntro = state.galleryReturn === 'scr-intro';
        state.visitStack.push({
          answers: state.answers.slice(),
          screen: fromIntro ? 'scr-intro' : 'scr-result'
        });
        state.answers = picks.slice();
        showVisitHint(POETS.find(x => x.id === id).name, fromIntro ? '返回封面' : '返回你的结果');
        finish();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  function openGallery(fromScreen) {
    state.galleryReturn = fromScreen || 'scr-result';
    buildGallery();
    show('scr-gallery');                        // 切到第四屏，自带淡入 + 回顶部
  }

  function closeGallery() {
    show(state.galleryReturn || 'scr-result');  // 回到打开图鉴前的页面
  }

  /* ---------- 时间刻度 ---------- */
  // 用"创作盛期"（生年+35）比，比拿生年硬比更公道
  function timeSpan(poet) {
    if (!poet.birth) return '';
    const now = new Date().getFullYear();
    const center = poet.birth + 35;
    const diff = now - center;

    if (diff <= 0) {
      return `你和 TA 活在同一个时代`;
    }

    // 千年以上用"约"，百年级别给具体数
    if (diff >= 1000) {
      return `你和 TA 之间，隔着约 ${Math.round(diff / 100) * 100} 年`;
    }
    return `你和 TA 之间，隔着 ${diff} 年`;
  }

  /* ---------- 保存结果卡 ---------- */
  function saveCard() {
    if (!state.result) return;
    if (window.CardRenderer) {
      window.CardRenderer.render(state.result);
    }
  }

  /* ---------- 事件 ---------- */
  function startQuiz() {
    clearTimeout(pickTimer);
    pickTimer = null;
    isTransitioning = false;
    state.idx = 0;
    state.answers.fill(null);
    state.visitStack = [];
    buildSessionOrder();
    hideVisitHint();
    applySkin('classical');   // 答题统一用古风底，结果揭晓才换
    show('scr-quiz');
    renderQ();
    loadPortraits();          // 答题过程中在后台静默加载画像
  }

  $('btnStart').addEventListener('click', startQuiz);

  const btnIntroGallery = $('btnIntroGallery');
  if (btnIntroGallery) {
    btnIntroGallery.addEventListener('click', () => openGallery('scr-intro'));
  }

  const btnQuizHome = $('btnQuizHome');
  if (btnQuizHome) {
    btnQuizHome.addEventListener('click', () => {
      clearTimeout(pickTimer);
      pickTimer = null;
      isTransitioning = false;
      applySkin('classical');
      show('scr-intro');
    });
  }

  $('btnBack').addEventListener('click', () => {
    if (state.idx <= 0) return;
    clearTimeout(pickTimer);
    pickTimer = null;
    isTransitioning = false;
    state.idx--;
    renderQ();
  });

  $('btnAgain').addEventListener('click', startQuiz);

  $('btnSave').addEventListener('click', saveCard);

  $('btnGallery').addEventListener('click', () => openGallery('scr-result'));
  $('btnGalleryClose').addEventListener('click', closeGallery);

  // 初始化同步 body 背景与空闲预加载画像
  applySkin('classical');
  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(() => loadPortraits(), { timeout: 2500 });
  } else {
    setTimeout(() => loadPortraits(), 1800);
  }

  /* ---------- 调试/验收接口 ---------- */
  // 直接注入答案并出结果，供自动化测试用
  window.__injectAnswers = function (picks) {
    state.idx = QS.length - 1;
    state.answers = picks.slice(0, QS.length);
    finish();
  };

  // 键盘 1-4 / A-D，左方向键或退格键返回上一题
  document.addEventListener('keydown', e => {
    if (!$('scr-quiz').classList.contains('active')) return;
    const k = e.key.toLowerCase();
    const map = { '1': 0, '2': 1, '3': 2, '4': 3, a: 0, b: 1, c: 2, d: 3 };
    if (k in map) pick(map[k]);
    if (e.key === 'ArrowLeft' || e.key === 'Backspace') {
      e.preventDefault();
      $('btnBack').click();
    }
  });

})();
