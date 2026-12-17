(function () {
  'use strict';

  var EMAIL = 'wergelis@msn.com';
  var LINE_ID = 'geliswu';
  // 匿名統計：貼上 Apps Script 網頁應用程式網址（留空則不送出）
  var STATS_URL = 'https://script.google.com/macros/s/AKfycbzG3xvb8xHTKkDyFAKzS5zZaiXvQj05meqzxQth3o4ZjPVZkfS5QmTLAWPsOVYWh6QeIT2p/exec';

  var DATA = {
    legacy: {
      title: 'Legacy .NET 系統 AI 健檢自評表',
      intro: '許多企業的核心系統已經用了十年以上：程式碼難維護、原開發者離職、舊套件有安全風險，現在又想用 AI 加快開發，卻擔心 AI 把程式改壞。這份自評表從五個面向，協助您看清系統現況，判斷導入 AI 前應該先補強哪些地方。',
      sections: [
        { name: '系統現況與技術債', why: '先了解系統本身的體質，才知道風險在哪裡。',
          tip: '建議先做一次系統架構與程式碼健檢：盤點相依套件與安全漏洞，找出風險最高的模組，排定改善優先順序。',
          items: [
            '系統使用的 .NET 版本仍在微軟官方支援期內（例如 .NET 8 以上或 .NET Framework 4.8）。',
            '核心模組有清楚的分層架構，商業邏輯沒有直接寫在畫面（WebForms code-behind）或 Controller 裡。',
            '團隊能明確說出系統中風險最高、最常出錯的 3 個模組。',
            '第三方套件（NuGet、前端套件）有完整清單，且沒有已知的重大安全漏洞。'
          ] },
        { name: '文件與知識傳承', why: 'AI 和新人一樣，需要看得懂的資訊才能正確修改系統。',
          tip: '知識只存在少數人腦中，是最大的風險。建議先把核心流程整理成 AI 與新人都看得懂的規格，這也是導入 AI 的第一步。',
          items: [
            '核心商業流程有文件或規格，不需要只靠資深同仁口耳相傳。',
            '原開發者或外包廠商離開後，團隊仍能獨立修改核心功能。',
            '資料庫結構與重要的 Stored Procedure 有說明文件。',
            '新進工程師能在一個月內獨立完成一般的變更需求（CR）。'
          ] },
        { name: '測試與品質驗證', why: '沒有驗證機制，就無法信任任何人（包括 AI）改過的程式碼。',
          tip: '沒有驗證機制就讓 AI 修改程式，等於無法得知有沒有改壞。建議先替核心模組補上單元測試，並建立 Code Review 規範。',
          items: [
            '核心模組有自動化的單元測試或整合測試。',
            '修改程式後，有固定方式確認「原有功能沒有被改壞」。',
            '有 Code Review 流程，而且有書面的審查規範。',
            '有 CI 自動建置與自動測試的流程。'
          ] },
        { name: 'AI 導入準備度', why: 'AI 能否發揮效果，取決於需求和 Context 能否被清楚地交給它。',
          tip: '建議先訂出 AI 使用規範與預算，並練習把需求寫成 Spec、拆成 AI 一次能完成且人能驗證的小步驟。',
          items: [
            '公司已明確規範哪些程式碼與資料可以交給雲端 AI 工具處理。',
            '團隊已決定要使用的 AI 工具（GitHub Copilot、Claude Code 等），並評估過費用。',
            '變更需求（CR）能寫成 AI 看得懂的規格（Spec），而不只是一句話。',
            '能把一個需求拆成「AI 一次完成、人能驗證」的小步驟。'
          ] },
        { name: '升級與現代化規劃', why: '有計畫的現代化，才能讓 AI 投資累積成長期資產。',
          tip: '建議先評估升級相容性與風險，提出分階段的改造計畫，並估算人力與時程，讓管理層能據此決策。',
          items: [
            '已評估升級到新版 .NET 的相容性與風險。',
            '有分階段的改造計畫，並排定優先順序。',
            '管理層了解技術債的成本，並願意投入資源改善。',
            '已估算升級或改造所需的人力與時程。'
          ] }
      ],
      bands: [
        { min: 32, label: '體質良好', color: '#1FBF7A', head: '系統具備導入 AI 的基礎',
          advice: ['下一步可建立團隊共用的 Spec、Command 與 Skills，讓 AI 產出一致且可審查。'] },
        { min: 20, label: '有明顯風險', color: '#F5A524', head: '可以導入 AI，但要先補強弱項',
          advice: ['建議優先補強得分最低的面向。', '從單一模組試行，並先補上驗證機制（測試、Review 規範）。'] },
        { min: 0, label: '高風險', color: '#E0705A', head: '直接讓 AI 修改系統，風險很高',
          advice: ['建議先做系統健檢，盤點技術債與相依套件。', '排定改善順序後，再逐步導入 AI。'] }
      ]
    },
    ai: {
      title: '企業導入 Claude Code / GitHub Copilot 避坑檢核表',
      intro: '買了 AI 工具的授權，團隊卻各寫各的；AI 一次產生大量程式碼，沒有人 Review 得完；Token 費用一路攀升，卻說不出效益在哪裡。這些都是企業導入 AI 開發工具最常見的坑。不論您正在評估或已經導入，這份檢核表都能幫您找出風險。',
      sections: [
        { name: '目標與成本', why: '沒有目標和預算，就無法判斷導入是否成功。',
          tip: '建議先定義 2～3 個可衡量的指標，並比較工具、方案與模型的費用，設定用量預算與追蹤機制。',
          items: [
            '導入前已定義想改善的指標（例如交付速度、缺陷數、Review 時間）。',
            '已比較不同工具、方案與模型的費用，並設定 Token 或用量預算。',
            '有專人追蹤每月的 AI 使用量與成本。',
            '管理層和團隊對「AI 能做什麼、不能做什麼」有一致的期待。'
          ] },
        { name: '資安與治理', why: '最貴的坑不是費用，而是機敏資料外流。',
          tip: '建議儘快訂出 AI 使用的資料分級規範，確認工具的資料政策，並限制 AI Agent 的執行權限。',
          items: [
            '已明訂哪些程式碼、客戶資料、機敏設定不能送進 AI 工具。',
            '已確認工具的資料保存與模型訓練政策符合公司規範。',
            'AI 產生的程式碼，和人寫的程式碼適用同一套審查標準。',
            'AI Agent 能執行的指令與能存取的目錄，有明確的權限限制。'
          ] },
        { name: '團隊規範與 Context', why: '團隊各寫各的，是 AI 成效不一致的主要原因。',
          tip: '建議建立團隊共用的專案說明檔，把常用流程整理成 Command 與 Skill，並學會控制 Context 的粒度。',
          items: [
            '有共用的專案說明檔（例如 CLAUDE.md、copilot-instructions.md）。',
            '常用的工作流程已整理成共用的 Command、Skill 或 Prompt，而不是各寫各的。',
            '團隊知道如何控制 Context 的範圍，不會一次把整個專案丟給 AI。',
            '新進人員能透過這些共用資產快速上手。'
          ] },
        { name: '驗證與品質', why: 'AI 寫得快沒有用，能被驗證才有用。',
          tip: '建議縮小 AI 每次的產出範圍，搭配自動化測試，並採用「先寫 Spec、審查後再實作」的流程。',
          items: [
            'AI 一次產生的程式碼量，控制在人能 Review 的範圍內。',
            '每次 AI 修改後，都有測試能驗證原有功能沒有被改壞。',
            '需求會先寫成 Spec 再交給 AI 實作，而且 Spec 本身也會被審查。',
            '能追溯哪些變更是 AI 產生的，以及經過誰審查。'
          ] },
        { name: '推廣與持續改善', why: '導入不是發完帳號就結束，而是持續累積的過程。',
          tip: '建議先選一個試點專案驗證成效，搭配教育訓練，並定期回顧、更新團隊的共用資產。',
          items: [
            '先在一個試點專案或小組驗證成效，再推廣到全公司。',
            '有安排教育訓練，而不是只發授權帳號。',
            '定期回顧導入成效，並更新規範與共用資產。',
            '團隊成員願意分享使用心得與踩坑經驗。'
          ] }
      ],
      bands: [
        { min: 32, label: '導入體質良好', color: '#1FBF7A', head: '已避開大部分常見陷阱',
          advice: ['下一步可邁向 Agentic SDLC，把更多流程交給 AI，並建立自動化驗證。'] },
        { min: 20, label: '有踩坑風險', color: '#F5A524', head: 'AI 已在使用，但成效與成本可能不如預期',
          advice: ['建議優先補強得分最低的面向，特別是「團隊規範」與「驗證」。'] },
        { min: 0, label: '高風險', color: '#E0705A', head: '現在擴大導入，很可能花了錢卻看不到效益',
          advice: ['建議先規劃導入策略、資安規範與試點範圍，再全面推廣。'] }
      ]
    }
  };

  var OPTS = [{ v: 2, t: '是' }, { v: 1, t: '部分' }, { v: 0, t: '否' }];
  var $ = function (id) { return document.getElementById(id); };
  var form = $('as-form'), result = $('as-result');
  var key = 'legacy', answers = {}, summary = '';

  function store() { try { localStorage.setItem('as-' + key, JSON.stringify(answers)); } catch (e) {} }
  function load() { try { return JSON.parse(localStorage.getItem('as-' + key)) || {}; } catch (e) { return {}; } }
  function total() { var n = 0; DATA[key].sections.forEach(function (s) { n += s.items.length; }); return n; }
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function render() {
    var d = DATA[key], no = 0, html = '';
    $('as-title').textContent = d.title;
    $('as-intro').textContent = d.intro;
    d.sections.forEach(function (s, si) {
      html += '<section class="as-sec" aria-labelledby="sec-' + si + '"><header><h3 id="sec-' + si + '">' + (si + 1) + '. ' + esc(s.name) +
        '</h3><span class="sub" data-sub="' + si + '"></span></header><p class="why">' + esc(s.why) + '</p>';
      s.items.forEach(function (q) {
        var id = 'q' + no;
        html += '<div class="as-q" id="row-' + id + '" role="radiogroup" aria-labelledby="t-' + id + '"><span class="no">' + (no + 1) +
          '</span><span class="txt" id="t-' + id + '">' + esc(q) + '</span><div class="as-opts">';
        OPTS.forEach(function (o) {
          html += '<label><input type="radio" name="' + id + '" value="' + o.v + '"' + (answers[id] === o.v ? ' checked' : '') +
            '><span>' + o.t + '</span></label>';
        });
        html += '</div></div>';
        no++;
      });
      html += '</section>';
    });
    form.innerHTML = html;
    result.classList.remove('show');
    update();
  }

  function scores() {
    var no = 0;
    return DATA[key].sections.map(function (s) {
      var got = 0;
      s.items.forEach(function () { var a = answers['q' + no++]; if (typeof a === 'number') got += a; });
      return { name: s.name, tip: s.tip, got: got, max: s.items.length * 2 };
    });
  }

  function update() {
    var n = total(), done = Object.keys(answers).length, sc = scores();
    $('as-count').textContent = '已完成 ' + done + ' / ' + n + ' 題';
    $('as-fill').style.width = (done / n * 100) + '%';
    $('as-bar').setAttribute('aria-valuenow', done);
    $('as-bar').setAttribute('aria-valuemax', n);
    sc.forEach(function (s, i) {
      var el = form.querySelector('[data-sub="' + i + '"]');
      if (el) el.textContent = '小計 ' + s.got + ' / ' + s.max;
    });
    for (var i = 0; i < n; i++) {
      var row = $('row-q' + i);
      if (row) row.classList.toggle('done', typeof answers['q' + i] === 'number');
    }
  }

  function showResult() {
    var n = total(), missing = [];
    for (var i = 0; i < n; i++) if (typeof answers['q' + i] !== 'number') missing.push(i);
    if (missing.length) {
      missing.forEach(function (i) {
        var r = $('row-q' + i); r.classList.remove('missing'); void r.offsetWidth; r.classList.add('missing');
      });
      $('row-q' + missing[0]).scrollIntoView({ behavior: 'smooth', block: 'center' });
      toast('還有 ' + missing.length + ' 題尚未作答');
      return;
    }
    var d = DATA[key], sc = scores();
    var sum = sc.reduce(function (a, s) { return a + s.got; }, 0), max = n * 2;
    var band = d.bands.filter(function (b) { return sum >= b.min; })[0];
    var weakest = sc.slice().sort(function (a, b) { return a.got / a.max - b.got / b.max; })[0];

    var ring = $('as-ring');
    ring.style.setProperty('--c', band.color);
    animate(function (p) {
      ring.style.setProperty('--p', p * sum / max * 100);
      $('as-score').textContent = Math.round(p * sum);
    });
    $('as-max').textContent = '滿分 ' + max;
    var b = $('as-band'); b.textContent = band.label; b.style.background = band.color;
    $('as-head').textContent = band.head;
    $('as-advice').innerHTML = band.advice.map(function (a) { return '<li>' + esc(a) + '</li>'; }).join('');

    $('as-bars').innerHTML = '<h4>各面向得分</h4>' + sc.map(function (s) {
      var pct = s.got / s.max * 100, c = pct >= 75 ? '#1FBF7A' : pct >= 50 ? '#F5A524' : '#E0705A';
      return '<div class="as-sbar' + (s === weakest ? ' weak' : '') + '"><div class="lbl"><span>' + esc(s.name) + (s === weakest ? '（最需優先處理）' : '') +
        '</span><span>' + s.got + ' / ' + s.max + '</span></div><div class="track"><i data-w="' + pct + '" style="background:' + c + '"></i></div></div>';
    }).join('');
    $('as-focus-name').textContent = '優先處理：' + weakest.name;
    $('as-focus-tip').textContent = weakest.tip;

    report(sum, band.label, sc);

    result.classList.add('show');
    result.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(function () {
      Array.prototype.forEach.call(result.querySelectorAll('.track i'), function (i) { i.style.width = i.getAttribute('data-w') + '%'; });
    }, 150);

    var lines = [d.title + ' 結果', '總分：' + sum + ' / ' + max + '（' + band.label + '）', ''].concat(
      sc.map(function (s) { return '・' + s.name + '：' + s.got + ' / ' + s.max; }),
      ['', '最需優先處理：' + weakest.name]);
    summary = lines.join('\n');
    $('as-mail').href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('【自評結果】' + d.title) +
      '&body=' + encodeURIComponent('Gelis 您好，\n\n以下是我們的自評結果，想請您給一些建議：\n\n' + summary +
        '\n\n公司名稱：\n聯絡人／職稱：\n目前最想解決的問題：\n');
  }

  // 匿名送出結果（只含分數與答案）；同一份答案只送一次
  function report(sum, label, sc) {
    if (!STATS_URL) return;
    var list = [];
    for (var i = 0; i < total(); i++) list.push(answers['q' + i]);
    var sig = key + ':' + list.join('');
    try {
      if (localStorage.getItem('as-sent') === sig) return;
      localStorage.setItem('as-sent', sig);
    } catch (e) {}
    try {
      fetch(STATS_URL, {
        method: 'POST', mode: 'no-cors', keepalive: true,
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ form: key, total: sum, band: label,
          sections: sc.map(function (s) { return s.got; }), answers: list })
      });
    } catch (e) {}
  }

  function animate(fn) {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { fn(1); return; }
    var t0 = null;
    requestAnimationFrame(function step(t) {
      if (t0 === null) t0 = t;
      var p = Math.min((t - t0) / 1100, 1);
      fn(1 - Math.pow(1 - p, 3));
      if (p < 1) requestAnimationFrame(step);
    });
  }

  var toastTimer;
  function toast(msg) {
    var el = $('as-toast'); el.textContent = msg; el.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2400);
  }

  function select(k, push) {
    if (!DATA[k]) k = 'legacy';
    key = k; answers = load();
    Array.prototype.forEach.call(document.querySelectorAll('.as-tab'), function (t) {
      t.setAttribute('aria-selected', t.getAttribute('data-key') === k ? 'true' : 'false');
    });
    if (push) history.replaceState(null, '', '#' + k);
    render();
  }

  form.addEventListener('change', function (e) {
    if (e.target.type !== 'radio') return;
    answers[e.target.name] = parseInt(e.target.value, 10);
    $('row-' + e.target.name).classList.remove('missing');
    store(); update();
  });
  $('as-submit').addEventListener('click', showResult);
  $('as-reset').addEventListener('click', function () {
    if (!Object.keys(answers).length || confirm('確定要清除目前的作答，重新開始嗎？')) {
      answers = {}; store(); render(); form.scrollIntoView({ behavior: 'smooth' });
    }
  });
  $('as-copy').addEventListener('click', function () {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(summary).then(
        function () { toast('已複製結果，可以貼到 LINE（ID：' + LINE_ID + '）傳給我'); },
        function () { toast('複製失敗，請改用截圖'); });
    } else toast('您的瀏覽器不支援自動複製，請改用截圖');
  });
  Array.prototype.forEach.call(document.querySelectorAll('.as-tab'), function (t) {
    t.addEventListener('click', function () { select(t.getAttribute('data-key'), true); });
  });
  window.addEventListener('hashchange', function () { select(location.hash.slice(1), false); });

  select(location.hash.slice(1), false);
})();
