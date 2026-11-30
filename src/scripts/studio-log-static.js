(function () {
  var FAV_KEY = "pss_favorites_v1";
  var LOG_KEY = "pss_craft_logs_v1";

  var DESSERT_LIST = [
    { id: "mini-glass-display-cabinet", title: "迷你復古雕花玻璃展示櫃", englishTitle: "Miniature Vintage Display Cabinet", scale: "1:12", coverImage: "../../desserts/platters-showcases/IMG_8280.JPG", summary: "奶油白雕花玻璃展示櫃內分四層陳列多款微縮蛋糕、水果塔與馬卡龍。" },
    { id: "strawberry-shortcake-classic", title: "法式草莓鮮奶油圓蛋糕", englishTitle: "Fraisier Cream Shortcake", scale: "1:12", coverImage: "../../desserts/cakes-tarts/IMG_8282.JPG", summary: "以淡粉色奶油花邊圍繞雪白蛋糕體，側面鑲嵌草莓切片，頂部點綴新鮮草莓。" },
    { id: "mixed-berry-custard-tart", title: "綜合莓果卡士達花朵塔", englishTitle: "Mixed Berry Custard Tart", scale: "1:12", coverImage: "../../desserts/cakes-tarts/IMG_8283.JPG", summary: "金黃波浪塔皮盛滿卡士達醬，擺放覆盆子、草莓、醋栗與粉色小花裝飾。" },
    { id: "pastel-french-macarons", title: "粉彩法式馬卡龍組", englishTitle: "Pastel French Macarons", scale: "1:12", coverImage: "../../desserts/pastries-macarons/IMG_8284.JPG", summary: "包含玫瑰粉、開心果綠、香草白、檸檬黃與焦糖摩卡五種法式粉彩色調。" },
    { id: "caramel-choux-puffs", title: "焦糖脆皮鮮奶油泡芙", englishTitle: "Caramel Choux à la Crème", scale: "1:12", coverImage: "../../desserts/pastries-macarons/IMG_8285.JPG", summary: "蓬鬆泡芙外殼夾入厚實香草鮮奶油，部分淋上閃亮焦糖糖漿。" },
    { id: "rose-cream-mille-feuille", title: "粉紅糖霜千層酥", englishTitle: "Rose Glaze Mille-Feuille", scale: "1:12", coverImage: "../../desserts/pastries-macarons/IMG_8286.JPG", summary: "三層酥脆千層派皮夾入淡粉色奶油球，頂部覆以光澤糖霜與單朵粉紅奶油花。" },
    { id: "double-layer-strawberry-gateau", title: "雙層草莓花園鮮奶油蛋糕", englishTitle: "Double-Tier Strawberry Gateau", scale: "1:12", coverImage: "../../desserts/cakes-tarts/IMG_8287.PNG", summary: "雙層海綿蛋糕夾入鮮奶油與草莓切片，頂部擺放草莓與綠色開心果碎，陳列於木桌高腳瓷盤。" },
    { id: "fresh-fruit-custard-tart", title: "繽紛鮮果卡士達大塔", englishTitle: "Fresh Orchard Fruit Tart", scale: "1:12", coverImage: "../../desserts/cakes-tarts/IMG_8289.PNG", summary: "匯集草莓、奇異果、藍莓與柑橘切片的法式鮮果塔，盛裝於金邊碎花瓷盤中。" },
    { id: "saint-honore-macaron-platter", title: "聖多諾黑與馬卡龍高腳盤", englishTitle: "Saint-Honoré & Macarons", scale: "1:12", coverImage: "../../desserts/pastries-macarons/IMG_8290.PNG", summary: "高腳瓷盤上陳列頂著焦糖脆片的聖多諾黑泡芙，搭配粉、綠、白三色馬卡龍。" },
    { id: "croissant-canele-brass-tray", title: "法式可頌與焦糖可麗露托盤", englishTitle: "Croissants & Canelés Tray", scale: "1:12", coverImage: "../../desserts/pastries-macarons/IMG_8291.PNG", summary: "金黃酥皮可頌與深焦糖色可麗露整齊擺放於雕花黃銅托盤，呈現法式晨間烘焙氛圍。" },
    { id: "eclairs-mille-feuille-plate", title: "閃電泡芙與千層派瓷盤組", englishTitle: "Éclairs & Mille-Feuille Duo", scale: "1:12", coverImage: "../../desserts/platters-showcases/IMG_8292.PNG", summary: "同一瓷盤匯集金箔黑巧克力閃電泡芙、覆盆子粉紅閃電泡芙與雙份花朵千層派。" },
    { id: "piping-worktable-props", title: "裱花工作檯與奶油玫瑰練習盤", englishTitle: "Piping Bench & Buttercream Roses", scale: "1:12", coverImage: "../../desserts/platters-showcases/IMG_8294.PNG", summary: "實木工作檯上擺放多色擠花袋、金屬花嘴與盛裝奶油玫瑰花型的碎花瓷盤。" },
    { id: "fingertip-scale-strawberry-cake", title: "指尖比例實拍：雙層草莓蛋糕", englishTitle: "Fingertip Scale Strawberry Cake", scale: "1:12", coverImage: "../../desserts/cakes-tarts/IMG_8297.PNG", summary: "以指尖輕捧迷你高腳盤上的雙層草莓鮮奶油蛋糕，直觀展現 1:12 微縮甜點的精巧尺寸。" },
    { id: "brass-curved-showcase-closeup", title: "黃銅弧形玻璃展示櫃雙層陳列", englishTitle: "Curved Brass Pastry Showcase", scale: "1:12", coverImage: "../../desserts/platters-showcases/IMG_8298.PNG", summary: "暖黃燈光映照下的弧形黃銅玻璃櫃，上下兩層滿載草莓塔、千層派、馬卡龍、泡芙與可麗露。" },
    { id: "miniature-fruit-basket", title: "微縮藤籃新鮮莓果與鮮果", englishTitle: "Miniature Orchard Fruit Basket", scale: "1:12", coverImage: "../../desserts/tea-fruits/IMG_8299.PNG", summary: "編織藤籃中盛滿草莓、覆盆子、藍莓、葡萄、橘子與西洋梨。" },
    { id: "mini-madeleine-tea-set", title: "法式骨瓷茶壺與貝殼瑪德蓮", englishTitle: "French Tea & Madeleines", scale: "1:12", coverImage: "../../desserts/tea-fruits/IMG_8300.PNG", summary: "玫瑰碎花茶壺組搭配粉紅與原味貝殼瑪德蓮，營造法式沙龍的悠閒午茶桌景。" },
    { id: "rose-soda-and-tea-bar", title: "玫瑰氣泡飲與手沖紅茶吧檯", englishTitle: "Rose Soda & Tea Bar", scale: "1:12", coverImage: "../../desserts/tea-fruits/IMG_8301.PNG", summary: "雕花木吧檯上陳列冰鎮草莓氣泡飲、琥珀色玻璃茶壺與熱紅茶杯。" },
    { id: "strawberry-mille-feuille-and-choux", title: "草莓千層切塊與覆盆子泡芙塔", englishTitle: "Strawberry Slice & Berry Choux", scale: "1:12", coverImage: "../../desserts/platters-showcases/IMG_8302.PNG", summary: "雙份瓷盤分別盛裝法式草莓切片蛋糕與覆盆子鮮奶油泡芙塔，旁附復古銀色餐具。" },
    { id: "rose-garland-celebration-cake", title: "珍珠玫瑰花環慶典蛋糕", englishTitle: "Rose Garland Celebration Cake", scale: "1:12", coverImage: "../../desserts/cakes-tarts/IMG_8303.PNG", summary: "蛋糕側面擠出優雅的法式花邊垂墜與珍珠點綴，頂部盛開著手工捏製的粉色黏土玫瑰花。" },
    { id: "showcase-selected-platter", title: "黃銅展示櫃精選午茶托盤", englishTitle: "Showcase Signature Platter", scale: "1:12", coverImage: "../../desserts/platters-showcases/IMG_8304.PNG", summary: "展示櫃內的黃銅托盤匯集覆盆子花朵塔、金箔巧克力閃電泡芙、粉色馬卡龍、泡芙與草莓方塊蛋糕。" },
    { id: "honey-lemon-tea-table", title: "鼠尾草綠桌蜂蜜檸檬紅茶組", englishTitle: "Honey Lemon Tea on Sage Table", scale: "1:12", coverImage: "../../desserts/tea-fruits/IMG_8305.PNG", summary: "鼠尾草綠木桌上擺放玻璃紅茶壺、碎花茶杯、新鮮切半柑橘與迷你蜂蜜罐。" },
    { id: "window-berry-cake-tea-corner", title: "窗邊莓果切片蛋糕獨享時光", englishTitle: "Window Corner Berry Cake", scale: "1:12", coverImage: "../../desserts/tea-fruits/IMG_8306.PNG", summary: "法式木門窗邊的大理石圓桌上，擺放著一塊莓果鮮奶油切片蛋糕與熱茶。" }
  ];

  function getFavorites() {
    try { return JSON.parse(localStorage.getItem(FAV_KEY) || "[]"); } catch (e) { return []; }
  }
  function toggleFavorite(id) {
    var list = getFavorites();
    var idx = list.indexOf(id);
    if (idx >= 0) list.splice(idx, 1);
    else list.push(id);
    localStorage.setItem(FAV_KEY, JSON.stringify(list));
    updateBadge(list.length);
    return list.indexOf(id) >= 0;
  }
  function updateBadge(count) {
    var b = document.getElementById("nav-fav-count");
    if (b) b.textContent = count;
  }

  function getCraftLogs() {
    try { return JSON.parse(localStorage.getItem(LOG_KEY) || "[]"); } catch (e) { return []; }
  }
  function addCraftLog(entry) {
    var logs = getCraftLogs();
    var now = new Date().toISOString();
    logs.unshift({
      id: "log-" + Date.now(),
      title: entry.title.trim(),
      scale: entry.scale || "1:12",
      status: entry.status || "規劃中",
      usedMaterials: (entry.usedMaterials || "").split(/[、,，]/).map(function (s) { return s.trim(); }).filter(Boolean),
      notes: (entry.notes || "").trim(),
      createdAt: now,
      updatedAt: now
    });
    localStorage.setItem(LOG_KEY, JSON.stringify(logs));
  }
  function deleteCraftLog(id) {
    var logs = getCraftLogs().filter(function (x) { return x.id !== id; });
    localStorage.setItem(LOG_KEY, JSON.stringify(logs));
  }
  function updateCraftLogStatus(id, status) {
    var logs = getCraftLogs().map(function (x) {
      if (x.id === id) { x.status = status; x.updatedAt = new Date().toISOString(); }
      return x;
    });
    localStorage.setItem(LOG_KEY, JSON.stringify(logs));
  }

  // === Traditional Chinese PDF Export ===
  function wrapText(ctx, text, maxWidth) {
    var lines = [];
    var paras = String(text || "").split(/\r?\n/);
    for (var p = 0; p < paras.length; p++) {
      var para = paras[p];
      if (!para) { lines.push(""); continue; }
      var current = "";
      for (var i = 0; i < para.length; i++) {
        var ch = para.charAt(i);
        var test = current + ch;
        if (ctx.measureText(test).width > maxWidth && current.length > 0) {
          lines.push(current);
          current = ch;
        } else {
          current = test;
        }
      }
      if (current) lines.push(current);
    }
    return lines;
  }

  function base64ToUint8Array(b64) {
    var bin = atob(b64);
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes;
  }

  function concatUint8Arrays(chunks) {
    var total = 0;
    for (var i = 0; i < chunks.length; i++) total += chunks[i].length;
    var out = new Uint8Array(total);
    var off = 0;
    for (var j = 0; j < chunks.length; j++) {
      out.set(chunks[j], off);
      off += chunks[j].length;
    }
    return out;
  }

  function buildPdfFromJpegs(pages) {
    var encoder = new TextEncoder();
    var parts = [];
    var offsets = [0];
    var pos = 0;
    function pushBytes(arr) { parts.push(arr); pos += arr.length; }
    function pushStr(str) { pushBytes(encoder.encode(str)); }

    pushStr("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");
    var pageIds = [];
    for (var i = 0; i < pages.length; i++) pageIds.push((3 + i * 3) + " 0 R");

    offsets.push(pos);
    pushStr("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");
    offsets.push(pos);
    pushStr("2 0 obj\n<< /Type /Pages /Kids [" + pageIds.join(" ") + "] /Count " + pages.length + " >>\nendobj\n");

    var pw = "595.28", ph = "841.89";
    for (var pIdx = 0; pIdx < pages.length; pIdx++) {
      var p = pages[pIdx];
      var pageObj = 3 + pIdx * 3;
      var contentObj = 4 + pIdx * 3;
      var imgObj = 5 + pIdx * 3;

      offsets.push(pos);
      pushStr(pageObj + " 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " + pw + " " + ph + "] /Resources << /XObject << /Im" + pIdx + " " + imgObj + " 0 R >> >> /Contents " + contentObj + " 0 R >>\nendobj\n");

      var streamBytes = encoder.encode("q\n" + pw + " 0 0 " + ph + " 0 0 cm\n/Im" + pIdx + " Do\nQ\n");
      offsets.push(pos);
      pushStr(contentObj + " 0 obj\n<< /Length " + streamBytes.length + " >>\nstream\n");
      pushBytes(streamBytes);
      pushStr("\nendstream\nendobj\n");

      offsets.push(pos);
      pushStr(imgObj + " 0 obj\n<< /Type /XObject /Subtype /Image /Width " + p.width + " /Height " + p.height + " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + p.jpegBytes.length + " >>\nstream\n");
      pushBytes(p.jpegBytes);
      pushStr("\nendstream\nendobj\n");
    }

    var xrefPos = pos;
    var totalObjs = offsets.length;
    pushStr("xref\n0 " + totalObjs + "\n0000000000 65535 f \n");
    for (var k = 1; k < totalObjs; k++) {
      pushStr(String(offsets[k]).padStart(10, "0") + " 00000 n \n");
    }
    pushStr("trailer\n<< /Size " + totalObjs + " /Root 1 0 R >>\nstartxref\n" + xrefPos + "\n%%EOF");
    return new Blob([concatUint8Arrays(parts)], { type: "application/pdf" });
  }

  function exportToPdf(craftLogs, favoriteDesserts) {
    var W = 1240, H = 1754, MARGIN = 84, CONTENT_W = W - MARGIN * 2;
    var FONT_SANS = '"Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';
    var FONT_SERIF = '"Noto Serif TC", "Playfair Display", Georgia, serif';
    var canvases = [], canvas, ctx, y;

    function startNewPage(isFirst) {
      canvas = document.createElement("canvas");
      canvas.width = W; canvas.height = H;
      ctx = canvas.getContext("2d");
      ctx.fillStyle = "#FAF5EC";
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = "#C59B48";
      ctx.lineWidth = 3;
      ctx.strokeRect(36, 36, W - 72, H - 72);
      y = 92;
      if (isFirst) {
        ctx.fillStyle = "#3B281B";
        ctx.font = "bold 38px " + FONT_SERIF;
        ctx.fillText("Pocket Sweets Studio · 掌心甜點研究所", MARGIN, y);
        y += 42;
        ctx.fillStyle = "#5E422E";
        ctx.font = "22px " + FONT_SANS;
        ctx.fillText("個人微縮甜點製作紀錄表（匯出日期：" + new Date().toLocaleDateString("zh-TW") + "）", MARGIN, y);
        y += 24;
        ctx.strokeStyle = "#C59B48";
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(MARGIN, y); ctx.lineTo(W - MARGIN, y); ctx.stroke();
        y += 42;
      } else {
        ctx.fillStyle = "#8C6A50";
        ctx.font = "20px " + FONT_SANS;
        ctx.fillText("Pocket Sweets Studio — 個人製作紀錄（續頁）", MARGIN, y);
        y += 38;
      }
      canvases.push(canvas);
    }

    function ensureSpace(h) { if (y + h > H - 96) startNewPage(false); }

    startNewPage(true);
    ctx.fillStyle = "#3B281B";
    ctx.font = "bold 28px " + FONT_SERIF;
    ctx.fillText("手作製作紀錄（共 " + craftLogs.length + " 筆）", MARGIN, y);
    y += 36;

    if (craftLogs.length === 0) {
      ctx.fillStyle = "#5E422E";
      ctx.font = "22px " + FONT_SANS;
      ctx.fillText("目前尚未新增製作紀錄。", MARGIN, y);
      y += 46;
    } else {
      for (var i = 0; i < craftLogs.length; i++) {
        var log = craftLogs[i];
        ctx.font = "21px " + FONT_SANS;
        var matText = (log.usedMaterials && log.usedMaterials.length) ? "使用材料：" + log.usedMaterials.join("、") : "使用材料：未填寫";
        var matLines = wrapText(ctx, matText, CONTENT_W - 44);
        var noteText = log.notes ? "心得筆記：" + log.notes : "心得筆記：無";
        var noteLines = wrapText(ctx, noteText, CONTENT_W - 44);
        var boxH = 104 + matLines.length * 30 + noteLines.length * 30 + 20;
        ensureSpace(boxH + 20);

        ctx.fillStyle = "#FFFDF9";
        ctx.fillRect(MARGIN, y, CONTENT_W, boxH);
        ctx.strokeStyle = "#C59B48";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(MARGIN, y, CONTENT_W, boxH);

        var cy = y + 38;
        ctx.fillStyle = "#3B281B";
        ctx.font = "bold 25px " + FONT_SERIF;
        ctx.fillText(log.title || "未命名作品", MARGIN + 22, cy);

        ctx.fillStyle = "#7E9674";
        ctx.font = "bold 20px " + FONT_SANS;
        var statusTxt = "[" + (log.status || "規劃中") + "]";
        ctx.fillText(statusTxt, W - MARGIN - 22 - ctx.measureText(statusTxt).width, cy);

        cy += 34;
        ctx.fillStyle = "#8C6A50";
        ctx.font = "20px " + FONT_SANS;
        var created = log.createdAt ? new Date(log.createdAt).toLocaleDateString("zh-TW") : "";
        ctx.fillText("製作比例尺：" + (log.scale || "1:12") + "   ｜   紀錄日期：" + created, MARGIN + 22, cy);

        cy += 34;
        ctx.fillStyle = "#5E422E";
        ctx.font = "21px " + FONT_SANS;
        for (var m = 0; m < matLines.length; m++) { ctx.fillText(matLines[m], MARGIN + 22, cy); cy += 30; }
        for (var n = 0; n < noteLines.length; n++) { ctx.fillText(noteLines[n], MARGIN + 22, cy); cy += 30; }
        y += boxH + 22;
      }
    }

    ensureSpace(120);
    y += 14;
    ctx.fillStyle = "#3B281B";
    ctx.font = "bold 28px " + FONT_SERIF;
    ctx.fillText("已收藏的展示櫃甜點（共 " + favoriteDesserts.length + " 件）", MARGIN, y);
    y += 36;
    ctx.font = "21px " + FONT_SANS;
    if (favoriteDesserts.length === 0) {
      ctx.fillStyle = "#5E422E";
      ctx.fillText("目前尚未收藏展示櫃甜點。", MARGIN, y);
    } else {
      for (var d = 0; d < favoriteDesserts.length; d++) {
        ensureSpace(40);
        ctx.fillStyle = "#3B281B";
        ctx.fillText("• " + favoriteDesserts[d].title + "（" + favoriteDesserts[d].scale + "）", MARGIN + 10, y);
        y += 32;
      }
    }

    for (var cIdx = 0; cIdx < canvases.length; cIdx++) {
      var c2 = canvases[cIdx].getContext("2d");
      c2.fillStyle = "#8C6A50";
      c2.font = "18px " + FONT_SANS;
      var fStr = "第 " + (cIdx + 1) + " / " + canvases.length + " 頁  ·  Pocket Sweets Studio";
      c2.fillText(fStr, (W - c2.measureText(fStr).width) / 2, H - 52);
    }

    var jpegPages = canvases.map(function (cv) {
      return {
        width: W,
        height: H,
        jpegBytes: base64ToUint8Array(cv.toDataURL("image/jpeg", 0.92).split(",")[1])
      };
    });

    var blob = buildPdfFromJpegs(jpegPages);
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "pocket-sweets-studio-craft-log.pdf";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  }

  document.addEventListener("DOMContentLoaded", function () {
    var toggleBtn = document.getElementById("nav-toggle-btn");
    var navList = document.getElementById("nav-links-list");
    if (toggleBtn && navList) {
      toggleBtn.addEventListener("click", function () { navList.classList.toggle("open"); });
    }

    updateBadge(getFavorites().length);

    var favGrid = document.getElementById("saved-desserts-grid");
    var logsWrap = document.getElementById("craft-logs-list");
    var form = document.getElementById("craft-log-form");
    var exportJsonBtn = document.getElementById("export-logs-btn");
    var exportPdfBtn = document.getElementById("export-pdf-btn");
    if (!favGrid || !logsWrap || !form) return;

    var params = new URLSearchParams(window.location.search);
    var prefill = params.get("dessert");
    if (prefill) {
      var titleInput = document.getElementById("log-title");
      if (titleInput) titleInput.value = prefill;
    }

    function renderFavorites() {
      var favIds = getFavorites();
      var favItems = DESSERT_LIST.filter(function (d) { return favIds.indexOf(d.id) >= 0; });
      favGrid.innerHTML = "";
      if (favItems.length === 0) {
        favGrid.innerHTML = '<p style="color:var(--color-wood-medium);">尚未收藏任何甜點。前往<a href="gallery.html" style="text-decoration:underline;font-weight:600;">甜點展示櫃</a>點選愛心加入收藏吧！</p>';
        return;
      }
      favItems.forEach(function (item) {
        var card = document.createElement("article");
        card.className = "showcase-card";
        card.innerHTML =
          '<div class="showcase-card__media">' +
          '  <img src="' + item.coverImage + '" alt="' + item.title + '" loading="lazy" />' +
          '  <span class="showcase-card__scale">' + item.scale + '</span>' +
          '  <button class="fav-toggle is-fav" type="button" title="移除收藏">♥</button>' +
          '</div>' +
          '<div class="showcase-card__body">' +
          '  <h3 class="showcase-card__title">' + item.title + '</h3>' +
          '  <p class="showcase-card__desc">' + item.summary + '</p>' +
          '</div>';
        card.querySelector(".fav-toggle").addEventListener("click", function () {
          toggleFavorite(item.id);
          renderFavorites();
        });
        favGrid.appendChild(card);
      });
    }

    function renderLogs() {
      var logs = getCraftLogs();
      if (logs.length === 0) {
        logsWrap.innerHTML = '<p style="color:var(--color-wood-medium);">目前還沒有手作紀錄，填寫左側表單記錄你的第一件微縮甜點作品吧！</p>';
        return;
      }
      logsWrap.innerHTML = logs.map(function (log) {
        var mats = (log.usedMaterials && log.usedMaterials.length)
          ? '<div style="margin-bottom:0.45rem;">' + log.usedMaterials.map(function (m) { return '<span class="tag-chip" style="margin-right:0.35rem;">' + m + '</span>'; }).join("") + '</div>'
          : "";
        var notesHtml = log.notes ? '<p style="margin:0 0 0.65rem;font-size:0.9rem;">' + log.notes + '</p>' : "";
        var options = ["規劃中", "製作中", "乾燥中", "已完成"].map(function (s) {
          return '<option value="' + s + '"' + (log.status === s ? " selected" : "") + '>' + s + '</option>';
        }).join("");
        return (
          '<div class="log-item">' +
          '  <div class="log-item__head">' +
          '    <strong style="font-family:var(--font-serif);font-size:1.05rem;">' + log.title + '</strong>' +
          '    <span class="status-pill">' + log.status + '</span>' +
          '  </div>' +
          '  <div style="font-size:0.82rem;color:var(--color-wood-light);margin-bottom:0.45rem;">比例：' + log.scale + ' ｜ 紀錄時間：' + new Date(log.createdAt).toLocaleDateString("zh-TW") + '</div>' +
             mats + notesHtml +
          '  <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">' +
          '    <select class="select-vintage log-status-select" data-id="' + log.id + '" style="padding:0.25rem 0.55rem;font-size:0.82rem;">' + options + '</select>' +
          '    <button class="pill-btn log-del-btn" data-id="' + log.id + '" type="button" style="font-size:0.8rem;">刪除</button>' +
          '  </div>' +
          '</div>'
        );
      }).join("");

      logsWrap.querySelectorAll(".log-del-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          deleteCraftLog(btn.getAttribute("data-id"));
          renderLogs();
        });
      });
      logsWrap.querySelectorAll(".log-status-select").forEach(function (sel) {
        sel.addEventListener("change", function () {
          updateCraftLogStatus(sel.getAttribute("data-id"), sel.value);
          renderLogs();
        });
      });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var title = document.getElementById("log-title").value;
      if (!title.trim()) return;
      addCraftLog({
        title: title,
        scale: document.getElementById("log-scale").value,
        status: document.getElementById("log-status").value,
        usedMaterials: document.getElementById("log-materials").value,
        notes: document.getElementById("log-notes").value
      });
      form.reset();
      renderLogs();
    });

    if (exportPdfBtn) {
      exportPdfBtn.addEventListener("click", function () {
        var favIds = getFavorites();
        var favoriteDesserts = DESSERT_LIST.filter(function (d) { return favIds.indexOf(d.id) >= 0; });
        exportToPdf(getCraftLogs(), favoriteDesserts);
      });
    }

    if (exportJsonBtn) {
      exportJsonBtn.addEventListener("click", function () {
        var data = { favorites: getFavorites(), craftLogs: getCraftLogs(), exportedAt: new Date().toISOString() };
        var blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = "pocket-sweets-studio-logs.json";
        a.click();
        URL.revokeObjectURL(url);
      });
    }

    renderFavorites();
    renderLogs();
  });
})();
