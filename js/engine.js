/* 诗人测验站 · 计分引擎（v3 · 每诗人经验分布归一化）
 *
 * v1 教训：题目混着加分 → 某些维度组合打不出来 → 有人永远测不到
 * v2 教训：百分位对齐 + z-score 仍不够 → 中庸向量跟谁都像，极端诗人被压制
 *
 * v3 解法：per-poet CDF 归一化
 *   1. 采样大量随机用户（各维度按题目实际分布独立抽样）
 *   2. 对每个诗人，算出所有随机用户与他的相似度，排序存成经验分布
 *   3. 新用户来了，对每个诗人算相似度，再查"在这个诗人的分布里排第几"
 *   4. 取排名百分位最高的诗人
 *
 * 这样每个诗人的分数都被映射到 [0,1] 均匀分布，30 人完全可比，
 * 谁都不会因为"向量太极端"而被系统性压制。
 */

(function (root) {
  'use strict';

  const DIMS = root.DIMENSIONS;
  const KEYS = DIMS.map(d => d.key);
  const QS = root.QUESTIONS;
  const POETS = root.POETS;

  const SAMPLE_COUNT = 12000;

  /* ---------- 1. 题目分数分布 ---------- */
  let DIST = null;

  function buildDistribution(sampleCount) {
    sampleCount = sampleCount || 40000;
    const pool = {};
    KEYS.forEach(k => pool[k] = []);

    // 固定种子，保证可复现
    let seed = 20261212;
    const rand = () => {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      return seed / 0x7fffffff;
    };

    for (let n = 0; n < sampleCount; n++) {
      const s = {};
      KEYS.forEach(k => s[k] = 0);
      for (let qi = 0; qi < QS.length; qi++) {
        const v = QS[qi].options[Math.floor(rand() * 4)].v;
        for (const k in v) s[k] += v[k];
      }
      KEYS.forEach(k => pool[k].push(s[k]));
    }

    const dist = {};
    KEYS.forEach(k => {
      pool[k].sort((a, b) => a - b);
      dist[k] = pool[k];
    });
    return dist;
  }

  function getDist() {
    if (!DIST) DIST = buildDistribution();
    return DIST;
  }

  function toPercentile(score, arr) {
    if (!arr || !arr.length) return 50;

    // 二分查找中位排名（mid-rank）：等于该分数的样本算半个
    // 相比线性扫描，buildCDF() 可从 ~38 亿次迭代降至 ~150 万次
    let lo = 0, hi = arr.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (arr[mid] < score) lo = mid + 1;
      else hi = mid;
    }
    const less = lo;

    hi = arr.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (arr[mid] <= score) lo = mid + 1;
      else hi = mid;
    }
    const equal = lo - less;
    const raw = (less + equal * 0.5) / arr.length * 100;

    // 压缩到 6-94，留出余量：
    // 1) 雷达图不会因为 0 值塌到圆心
    // 2) 显示的数字不会出现刺眼的 0 / 100
    return 6 + raw * 0.88;
  }

  /* ---------- 2. 计分 ---------- */
  function collectScores(answers) {
    const score = {};
    KEYS.forEach(k => score[k] = 0);
    answers.forEach((pick, qi) => {
      if (pick === null || pick === undefined) return;
      const v = QS[qi].options[pick].v || {};
      for (const k in v) score[k] += v[k];
    });
    return score;
  }

  function toPercentileVec(score) {
    const dist = getDist();
    const out = {};
    KEYS.forEach(k => out[k] = toPercentile(score[k], dist[k]));
    return out;
  }

  // 诗人向量 0-10 → 与用户百分位同一套压缩刻度（6-94）
  function poetToPercentile(vec) {
    const out = {};
    KEYS.forEach(k => out[k] = 6 + (vec[k] || 0) / 10 * 88);
    return out;
  }

  /* ---------- 3. 相似度 ---------- */
  function cosine(a, b) {
    let dot = 0, na = 0, nb = 0;
    for (const k of KEYS) {
      const x = a[k] || 0, y = b[k] || 0;
      dot += x * y; na += x * x; nb += y * y;
    }
    return na && nb ? dot / (Math.sqrt(na) * Math.sqrt(nb)) : 0;
  }

  function weightedSim(a, b) {
    let sum = 0;
    for (const k of KEYS) {
      const d = ((a[k] || 0) - (b[k] || 0)) / 100;
      sum += d * d;
    }
    return 1 - Math.sqrt(sum / KEYS.length);
  }

  // 余弦看形状 + 距离看幅度
  function similarity(a, b) {
    return 0.55 * cosine(a, b) + 0.45 * weightedSim(a, b);
  }

  /* ---------- 4. 每个诗人的经验分布 ---------- */
  let CDF = null;

  function buildCDF() {
    const dist = getDist();

    // 生成随机用户：各维度独立按题目实际分布抽样（近似真实用户）
    const users = [];
    let seed = 987654;
    const rand = () => {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      return seed / 0x7fffffff;
    };

    for (let n = 0; n < SAMPLE_COUNT; n++) {
      const u = {};
      KEYS.forEach(k => {
        const arr = dist[k];
        u[k] = toPercentile(arr[Math.floor(rand() * arr.length)], arr);
      });
      users.push(u);
    }

    const cdf = {};
    POETS.forEach(p => {
      const pp = poetToPercentile(p.vec);
      const sims = users.map(u => similarity(u, pp)).sort((a, b) => a - b);
      cdf[p.id] = sims;
    });

    return cdf;
  }

  function getCDF() {
    if (!CDF) CDF = buildCDF();
    return CDF;
  }

  // 相似度 → 在该诗人分布里的排名百分位（0-1）
  function toCDFRank(sim, arr) {
    if (!arr || !arr.length) return 0.5;
    let lo = 0, hi = arr.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (arr[mid] < sim) lo = mid + 1;
      else hi = mid;
    }
    return lo / arr.length;
  }

  /* ---------- 5. 排名 ---------- */
  function rank(answers) {
    const score = collectScores(answers);
    const userPct = toPercentileVec(score);
    const cdf = getCDF();

    const list = POETS.map(p => {
      const pp = poetToPercentile(p.vec);
      const raw = similarity(userPct, pp);
      const rankPct = toCDFRank(raw, cdf[p.id]);
      return {
        poet: p,
        sim: raw,           // 原始相似度，用于展示
        rank: rankPct,      // 在该诗人分布里的百分位，用于排序
        pct: rankPct * 100
      };
    });

    list.sort((a, b) => b.rank - a.rank);

    // 对立诗人：把用户百分位翻转
    const inv = {};
    KEYS.forEach(k => inv[k] = 100 - userPct[k]);
    const oppList = POETS.map(p => {
      const raw = similarity(inv, poetToPercentile(p.vec));
      return { poet: p, sim: raw, rank: toCDFRank(raw, cdf[p.id]) };
    }).sort((a, b) => b.rank - a.rank);

    // 异代同频：跨层最高分
    const topLayer = list[0].poet.layer;
    const kindred = list.find(x =>
      x.poet.layer !== topLayer && x.poet.id !== list[0].poet.id
    ) || list[1];

    return {
      scores: score,
      percentiles: userPct,
      ranked: list,
      top: list[0],
      opposite: oppList[0],
      kindred
    };
  }

  root.Engine = {
    buildDistribution, getDist, toPercentile,
    collectScores, toPercentileVec, poetToPercentile,
    cosine, weightedSim, similarity,
    buildCDF, getCDF, toCDFRank,
    rank
  };

})(typeof window !== 'undefined' ? window : globalThis);
