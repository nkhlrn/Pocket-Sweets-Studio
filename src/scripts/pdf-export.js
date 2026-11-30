/**
 * Pocket Sweets Studio — 純前端繁體中文 PDF 匯出模組
 * 使用瀏覽器原生字型將工作檯紀錄繪製為高解析 A4 Canvas，並封裝為標準 PDF 1.4 檔案下載，
 * 確保繁體中文完整呈現且不依賴外部伺服器或大型字型檔。
 */

function wrapText(ctx, text, maxWidth) {
  const lines = [];
  const paragraphs = String(text || "").split(/\r?\n/);
  for (const para of paragraphs) {
    if (!para) {
      lines.push("");
      continue;
    }
    let current = "";
    for (const ch of para) {
      const test = current + ch;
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

function base64ToUint8Array(base64) {
  const bin = atob(base64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  return bytes;
}

function concatUint8Arrays(chunks) {
  const total = chunks.reduce((sum, c) => sum + c.length, 0);
  const out = new Uint8Array(total);
  let offset = 0;
  for (const c of chunks) {
    out.set(c, offset);
    offset += c.length;
  }
  return out;
}

function buildPdfFromJpegs(pages) {
  const encoder = new TextEncoder();
  const parts = [];
  const offsets = [0]; // 1-indexed object offsets
  let pos = 0;

  function pushBytes(arr) {
    parts.push(arr);
    pos += arr.length;
  }
  function pushStr(str) {
    pushBytes(encoder.encode(str));
  }

  pushStr("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");

  // Object numbering:
  // 1: Catalog
  // 2: Pages
  // For each page i (0..N-1):
  //   pageObj = 3 + i*3
  //   contentObj = 4 + i*3
  //   imageObj = 5 + i*3
  const pageCount = pages.length;
  const pageIds = [];
  for (let i = 0; i < pageCount; i++) {
    pageIds.push(`${3 + i * 3} 0 R`);
  }

  // Obj 1: Catalog
  offsets.push(pos);
  pushStr("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");

  // Obj 2: Pages
  offsets.push(pos);
  pushStr(`2 0 obj\n<< /Type /Pages /Kids [${pageIds.join(" ")}] /Count ${pageCount} >>\nendobj\n`);

  // A4 in points: 595.28 x 841.89
  const pw = "595.28";
  const ph = "841.89";

  for (let i = 0; i < pageCount; i++) {
    const p = pages[i];
    const pageObjId = 3 + i * 3;
    const contentObjId = 4 + i * 3;
    const imageObjId = 5 + i * 3;

    // Page Obj
    offsets.push(pos);
    pushStr(
      `${pageObjId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pw} ${ph}] ` +
      `/Resources << /XObject << /Im${i} ${imageObjId} 0 R >> >> /Contents ${contentObjId} 0 R >>\nendobj\n`
    );

    // Content Stream Obj
    const streamStr = `q\n${pw} 0 0 ${ph} 0 0 cm\n/Im${i} Do\nQ\n`;
    const streamBytes = encoder.encode(streamStr);
    offsets.push(pos);
    pushStr(`${contentObjId} 0 obj\n<< /Length ${streamBytes.length} >>\nstream\n`);
    pushBytes(streamBytes);
    pushStr("\nendstream\nendobj\n");

    // Image XObject
    offsets.push(pos);
    pushStr(
      `${imageObjId} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${p.width} /Height ${p.height} ` +
      `/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.jpegBytes.length} >>\nstream\n`
    );
    pushBytes(p.jpegBytes);
    pushStr("\nendstream\nendobj\n");
  }

  const xrefPos = pos;
  const totalObjs = offsets.length;
  pushStr(`xref\n0 ${totalObjs}\n`);
  pushStr("0000000000 65535 f \n");
  for (let i = 1; i < totalObjs; i++) {
    const off = String(offsets[i]).padStart(10, "0");
    pushStr(`${off} 00000 n \n`);
  }
  pushStr(`trailer\n<< /Size ${totalObjs} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`);

  return new Blob([concatUint8Arrays(parts)], { type: "application/pdf" });
}

export function exportCraftLogsToPdf({ craftLogs, favoriteDesserts }) {
  const W = 1240;
  const H = 1754;
  const MARGIN = 84;
  const CONTENT_W = W - MARGIN * 2;
  const FONT_SANS = '"Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif';
  const FONT_SERIF = '"Noto Serif TC", "Playfair Display", Georgia, serif';

  const canvases = [];
  let canvas, ctx, y;

  function startNewPage(isFirst) {
    canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    ctx = canvas.getContext("2d");

    // Cream wall background
    ctx.fillStyle = "#FAF5EC";
    ctx.fillRect(0, 0, W, H);

    // Subtle brass border frame
    ctx.strokeStyle = "#C59B48";
    ctx.lineWidth = 3;
    ctx.strokeRect(36, 36, W - 72, H - 72);

    y = 92;
    if (isFirst) {
      ctx.fillStyle = "#3B281B";
      ctx.font = `bold 38px ${FONT_SERIF}`;
      ctx.fillText("Pocket Sweets Studio · 掌心甜點研究所", MARGIN, y);
      y += 42;

      ctx.fillStyle = "#5E422E";
      ctx.font = `22px ${FONT_SANS}`;
      const dateStr = new Date().toLocaleDateString("zh-TW");
      ctx.fillText(`個人微縮甜點製作紀錄表（匯出日期：${dateStr}）`, MARGIN, y);
      y += 24;

      ctx.strokeStyle = "#C59B48";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(MARGIN, y);
      ctx.lineTo(W - MARGIN, y);
      ctx.stroke();
      y += 42;
    } else {
      ctx.fillStyle = "#8C6A50";
      ctx.font = `20px ${FONT_SANS}`;
      ctx.fillText("Pocket Sweets Studio — 個人製作紀錄（續頁）", MARGIN, y);
      y += 38;
    }
    canvases.push(canvas);
  }

  function ensureSpace(neededHeight) {
    if (y + neededHeight > H - 96) {
      startNewPage(false);
    }
  }

  startNewPage(true);

  // Section 1: Craft Logs
  ctx.fillStyle = "#3B281B";
  ctx.font = `bold 28px ${FONT_SERIF}`;
  ctx.fillText(`手作製作紀錄（共 ${craftLogs.length} 筆）`, MARGIN, y);
  y += 36;

  if (craftLogs.length === 0) {
    ctx.fillStyle = "#5E422E";
    ctx.font = `22px ${FONT_SANS}`;
    ctx.fillText("目前尚未新增製作紀錄。", MARGIN, y);
    y += 46;
  } else {
    for (const log of craftLogs) {
      ctx.font = `21px ${FONT_SANS}`;
      const matText = log.usedMaterials && log.usedMaterials.length
        ? `使用材料：${log.usedMaterials.join("、")}`
        : "使用材料：未填寫";
      const matLines = wrapText(ctx, matText, CONTENT_W - 44);
      const noteText = log.notes ? `心得筆記：${log.notes}` : "心得筆記：無";
      const noteLines = wrapText(ctx, noteText, CONTENT_W - 44);

      const boxH = 104 + matLines.length * 30 + noteLines.length * 30 + 20;
      ensureSpace(boxH + 20);

      // Card box
      ctx.fillStyle = "#FFFDF9";
      ctx.fillRect(MARGIN, y, CONTENT_W, boxH);
      ctx.strokeStyle = "#C59B48";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(MARGIN, y, CONTENT_W, boxH);

      let cy = y + 38;
      ctx.fillStyle = "#3B281B";
      ctx.font = `bold 25px ${FONT_SERIF}`;
      ctx.fillText(log.title || "未命名作品", MARGIN + 22, cy);

      // Status pill text on right
      ctx.fillStyle = "#7E9674";
      ctx.font = `bold 20px ${FONT_SANS}`;
      const statusText = `[${log.status || "規劃中"}]`;
      const sw = ctx.measureText(statusText).width;
      ctx.fillText(statusText, W - MARGIN - 22 - sw, cy);

      cy += 34;
      ctx.fillStyle = "#8C6A50";
      ctx.font = `20px ${FONT_SANS}`;
      const created = log.createdAt ? new Date(log.createdAt).toLocaleDateString("zh-TW") : "";
      ctx.fillText(`製作比例尺：${log.scale || "1:12"}   ｜   紀錄日期：${created}`, MARGIN + 22, cy);

      cy += 34;
      ctx.fillStyle = "#5E422E";
      ctx.font = `21px ${FONT_SANS}`;
      for (const line of matLines) {
        ctx.fillText(line, MARGIN + 22, cy);
        cy += 30;
      }
      for (const line of noteLines) {
        ctx.fillText(line, MARGIN + 22, cy);
        cy += 30;
      }

      y += boxH + 22;
    }
  }

  // Section 2: Favorited Desserts
  ensureSpace(120);
  y += 14;
  ctx.fillStyle = "#3B281B";
  ctx.font = `bold 28px ${FONT_SERIF}`;
  ctx.fillText(`已收藏的展示櫃甜點（共 ${favoriteDesserts.length} 件）`, MARGIN, y);
  y += 36;

  ctx.font = `21px ${FONT_SANS}`;
  if (favoriteDesserts.length === 0) {
    ctx.fillStyle = "#5E422E";
    ctx.fillText("目前尚未收藏展示櫃甜點。", MARGIN, y);
    y += 34;
  } else {
    for (const d of favoriteDesserts) {
      ensureSpace(40);
      ctx.fillStyle = "#3B281B";
      ctx.fillText(`• ${d.title}（${d.scale || "1:12"}）— ${d.englishTitle || ""}`, MARGIN + 10, y);
      y += 32;
    }
  }

  // Page numbers
  const totalPages = canvases.length;
  canvases.forEach((cv, idx) => {
    const c = cv.getContext("2d");
    c.fillStyle = "#8C6A50";
    c.font = `18px ${FONT_SANS}`;
    const footerStr = `第 ${idx + 1} / ${totalPages} 頁  ·  Pocket Sweets Studio`;
    const fw = c.measureText(footerStr).width;
    c.fillText(footerStr, (W - fw) / 2, H - 52);
  });

  const jpegPages = canvases.map((cv) => {
    const dataUrl = cv.toDataURL("image/jpeg", 0.92);
    const b64 = dataUrl.split(",")[1];
    return {
      width: W,
      height: H,
      jpegBytes: base64ToUint8Array(b64)
    };
  });

  const pdfBlob = buildPdfFromJpegs(jpegPages);
  const url = URL.createObjectURL(pdfBlob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "pocket-sweets-studio-craft-log.pdf";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
