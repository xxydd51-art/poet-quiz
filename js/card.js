/* 诗人测验站 · 结果卡渲染（Canvas）
 * 不依赖任何库，不联网，中文字体做降级链
 */
(function () {
  'use strict';

  const DIMS = window.DIMENSIONS;
  const KEYS = DIMS.map(d => d.key);

  const W = 750, H = 1000;

  // 三层配色
  const THEME = {
    classical: {
      bg1: '#f4ebd6', bg2: '#e2d5b8', bg3: '#d6c7a4',
      ink: '#2b2117', sub: '#6b5840', accent: '#a8382c',
      line: 'rgba(120,95,60,0.22)', fill: 'rgba(168,56,44,0.16)',
      titleFont: '"Songti SC","SimSun","STSong","Noto Serif SC",serif',
      bodyFont: '"Songti SC","SimSun","STSong",serif',
      nameLabel: '汝似', kindred: '似汝者', other: '非汝者',
      grain: true
    },
    modern: {
      bg1: '#f8f5ed', bg2: '#efeade', bg3: '#e4dccc',
      ink: '#1f2c3d', sub: '#5a5346', accent: '#2f4a6d',
      line: 'rgba(90,90,90,0.16)', fill: 'rgba(47,74,109,0.14)',
      titleFont: '"Songti SC","SimSun","STSong",serif',
      bodyFont: '"Songti SC","SimSun","STSong",serif',
      nameLabel: '先生似', kindred: '与先生同此心', other: '与先生异此心',
      grain: false
    },
    foreign: {
      bg1: '#241d16', bg2: '#191410', bg3: '#221a13',
      ink: '#f0e4cd', sub: '#a08a63', accent: '#c6a46a',
      line: 'rgba(198,164,106,0.24)', fill: 'rgba(198,164,106,0.18)',
      titleFont: 'Georgia,"Times New Roman",serif',
      bodyFont: 'Georgia,"Songti SC",serif',
      nameLabel: 'YOU ARE', kindred: 'THE KINDRED', other: 'THE OTHER',
      grain: true
    }
  };

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  // 文字换行
  function wrapText(ctx, text, x, y, maxW, lineH) {
    const chars = text.split('');
    let line = '', yy = y;
    for (let i = 0; i < chars.length; i++) {
      const test = line + chars[i];
      if (ctx.measureText(test).width > maxW && line) {
        ctx.fillText(line, x, yy);
        line = chars[i];
        yy += lineH;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, x, yy);
    return yy + lineH;
  }

  // 限行换行：最多 maxLines 行，超出用省略号
  function wrapTextLimited(ctx, text, x, y, maxW, lineH, maxLines) {
    const chars = text.split('');
    const lines = [];
    let line = '';

    for (let i = 0; i < chars.length; i++) {
      const test = line + chars[i];
      if (ctx.measureText(test).width > maxW && line) {
        lines.push(line);
        line = chars[i];
        if (lines.length === maxLines) break;
      } else {
        line = test;
      }
    }
    if (lines.length < maxLines && line) lines.push(line);

    // 还有剩余且已达上限 → 最后一行加省略号
    if (lines.length === maxLines) {
      let last = lines[maxLines - 1];
      // 判断原文是否已完全排完
      const used = lines.join('').length;
      if (used < chars.length) {
        while (ctx.measureText(last + '…').width > maxW && last.length > 1) {
          last = last.slice(0, -1);
        }
        lines[maxLines - 1] = last + '…';
      }
    }

    lines.forEach((l, i) => ctx.fillText(l, x, y + i * lineH));
    return lines.length;
  }

  /* ---------- 画雷达 ---------- */
  function drawRadar(ctx, cx, cy, R, pcts, t) {
    const n = KEYS.length;
    const pt = (i, ratio) => {
      const ang = -Math.PI / 2 + i * 2 * Math.PI / n;
      return [cx + Math.cos(ang) * R * ratio, cy + Math.sin(ang) * R * ratio];
    };

    // 网格
    ctx.strokeStyle = t.line;
    ctx.lineWidth = 1;
    [0.25, 0.5, 0.75, 1].forEach(r => {
      ctx.beginPath();
      KEYS.forEach((_, i) => {
        const [x, y] = pt(i, r);
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.stroke();
    });

    // 轴线
    KEYS.forEach((_, i) => {
      const [x, y] = pt(i, 1);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(x, y);
      ctx.stroke();
    });

    // 数据面
    ctx.beginPath();
    KEYS.forEach((k, i) => {
      const [x, y] = pt(i, Math.max(pcts[k] / 100, 0.14));
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fillStyle = t.fill;
    ctx.fill();
    ctx.strokeStyle = t.accent;
    ctx.lineWidth = 2;
    ctx.stroke();

    // 顶点
    ctx.fillStyle = t.accent;
    KEYS.forEach((k, i) => {
      const [x, y] = pt(i, Math.max(pcts[k] / 100, 0.14));
      ctx.beginPath();
      ctx.arc(x, y, 3.2, 0, Math.PI * 2);
      ctx.fill();
    });

    // 标签
    ctx.fillStyle = t.sub;
    ctx.font = '17px ' + t.bodyFont;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    KEYS.forEach((k, i) => {
      const [x, y] = pt(i, 1.22);
      ctx.fillText(DIMS[i].name, x, y);
    });
  }

  /* ---------- 主渲染 ---------- */
  function render(result) {
    const cv = document.getElementById('cardCanvas');
    const ctx = cv.getContext('2d');
    const p = result.top.poet;
    const t = THEME[p.layer] || THEME.classical;

    cv.width = W;
    cv.height = H;

    // 背景渐变
    const g = ctx.createLinearGradient(0, 0, W * 0.6, H);
    g.addColorStop(0, t.bg1);
    g.addColorStop(0.5, t.bg2);
    g.addColorStop(1, t.bg3);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    // 颗粒/纹理
    if (t.grain) {
      ctx.globalAlpha = 0.05;
      for (let i = 0; i < 2600; i++) {
        ctx.fillStyle = i % 2 ? '#000' : '#fff';
        ctx.fillRect(Math.random() * W, Math.random() * H, 1.5, 1.5);
      }
      ctx.globalAlpha = 1;
    }

    // 外框
    ctx.strokeStyle = t.line;
    ctx.lineWidth = 2;
    ctx.strokeRect(26, 26, W - 52, H - 52);

    ctx.textAlign = 'center';

    // 顶部小标
    ctx.fillStyle = t.accent;
    ctx.font = '19px ' + t.bodyFont;
    ctx.globalAlpha = 0.75;
    ctx.fillText(t.nameLabel, W / 2, 92);
    ctx.globalAlpha = 1;

    // 名字
    ctx.fillStyle = t.ink;
    ctx.font = '700 68px ' + t.titleFont;
    ctx.fillText(p.name, W / 2, 178);

    // 年代
    ctx.fillStyle = t.sub;
    ctx.font = '20px ' + t.bodyFont;
    ctx.fillText(p.era, W / 2, 218);

    // 英文名
    if (p.en) {
      ctx.fillStyle = t.sub;
      ctx.globalAlpha = 0.55;
      ctx.font = 'italic 17px Georgia, serif';
      ctx.fillText(p.en, W / 2, 246);
      ctx.globalAlpha = 1;
    }

    // 时间刻度（放在英文名下面，顺序才对）
    if (p.birth) {
      const now = new Date().getFullYear();
      const diff = now - (p.birth + 35);
      const span = diff >= 1000
        ? `隔着约 ${Math.round(diff / 100) * 100} 年`
        : `隔着 ${diff} 年`;
      ctx.fillStyle = t.sub;
      ctx.globalAlpha = 0.46;
      ctx.font = '15px ' + t.bodyFont;
      ctx.fillText(span, W / 2, 272);
      ctx.globalAlpha = 1;
    }

    // 诗句
    ctx.fillStyle = t.ink;
    ctx.font = '24px ' + t.bodyFont;
    const verseLines = p.verseCn
      ? [p.verse, p.verseCn]
      : [p.verse];
    let vy = 322;
    verseLines.forEach(line => {
      ctx.fillText(line, W / 2, vy);
      vy += 35;
    });

    ctx.fillStyle = t.accent;
    ctx.globalAlpha = 0.65;
    ctx.font = '16px ' + t.bodyFont;
    ctx.fillText('—— ' + p.verseSrc, W / 2, vy + 4);
    ctx.globalAlpha = 1;

    // ===== 下半部分：从下往上排，保证永远不溢出 =====

    // 固定底部位置
    const footY = H - 44;              // 页脚基线
    const cardH = 84;                  // 并排卡片高度
    const cardY = footY - 34 - cardH;  // 卡片顶边
    const tagsY = cardY - 26;          // 特质标签基线
    const tagBoxH = 30;

    // 雷达图：放在中段
    const radarCY = 536;
    const radarR = 82;
    drawRadar(ctx, W / 2, radarCY, radarR, result.percentiles, t);

    // 人设文字：在雷达和特质之间
    ctx.textAlign = 'left';
    const personaTop = radarCY + radarR + 48;
    ctx.fillStyle = t.accent;
    ctx.font = '700 17px ' + t.bodyFont;
    ctx.fillText('你是这样的人', 78, personaTop);

    ctx.fillStyle = t.ink;
    ctx.font = '18px ' + t.bodyFont;
    ctx.globalAlpha = 0.9;
    wrapTextLimited(ctx, p.persona, 78, personaTop + 28, W - 156, 29, 2);
    ctx.globalAlpha = 1;

    // 特质标签
    ctx.font = '15px ' + t.bodyFont;
    let tx = 78;
    p.tags.forEach(tag => {
      const tw = ctx.measureText(tag).width + 20;
      ctx.strokeStyle = t.accent;
      ctx.globalAlpha = 0.5;
      ctx.lineWidth = 1.4;
      roundRect(ctx, tx, tagsY - tagBoxH + 8, tw, tagBoxH, 2);
      ctx.stroke();
      ctx.globalAlpha = 0.9;
      ctx.fillStyle = t.accent;
      ctx.fillText(tag, tx + 10, tagsY);
      ctx.globalAlpha = 1;
      tx += tw + 9;
    });

    // 并排两块
    ctx.textAlign = 'center';
    const cardW = (W - 156 - 20) / 2;
    [t.kindred, t.other].forEach((lab, i) => {
      const cx2 = 78 + i * (cardW + 20);
      ctx.strokeStyle = t.line;
      ctx.lineWidth = 1.5;
      roundRect(ctx, cx2, cardY, cardW, cardH, 3);
      ctx.stroke();

      ctx.fillStyle = t.accent;
      ctx.globalAlpha = 0.72;
      ctx.font = '13px ' + t.bodyFont;
      ctx.fillText(lab, cx2 + cardW / 2, cardY + 27);
      ctx.globalAlpha = 1;

      const name = i === 0 ? result.kindred.poet.name : result.opposite.poet.name;
      ctx.fillStyle = t.ink;
      ctx.font = '700 23px ' + t.titleFont;
      ctx.fillText(name, cx2 + cardW / 2, cardY + 62);
    });

    // 页脚
    ctx.textAlign = 'center';
    ctx.fillStyle = t.sub;
    ctx.globalAlpha = 0.38;
    ctx.font = '13px ' + t.bodyFont;
    ctx.fillText('测测你像哪个诗人', W / 2, footY);
    ctx.globalAlpha = 1;

    // 下载
    cv.toBlob(blob => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = '我像' + p.name + '.png';
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 3000);

      // 提示
      let tip = document.querySelector('.save-tip');
      if (!tip) {
        tip = document.createElement('div');
        tip.className = 'save-tip';
        tip.style.cssText = 'position:fixed;left:50%;bottom:36px;transform:translate(-50%,14px);' +
          'background:rgba(20,20,20,.9);color:#fff;font-size:13px;padding:11px 22px;' +
          'border-radius:99px;opacity:0;transition:all .28s;z-index:99;letter-spacing:1px';
        document.body.appendChild(tip);
      }
      tip.textContent = '结果卡已保存到下载文件夹';
      requestAnimationFrame(() => {
        tip.style.opacity = '1';
        tip.style.transform = 'translate(-50%,0)';
      });
      setTimeout(() => {
        tip.style.opacity = '0';
        tip.style.transform = 'translate(-50%,14px)';
      }, 2400);
    }, 'image/png');
  }

  window.CardRenderer = { render };

})();
