/* PTG TẠM TÍNH – Vinhomes Green Paradise Cần Giờ (theo mẫu bảng PTG của SGP).
   Mỗi phương án thanh toán là 1 bảng: Tiến độ chuẩn, Thanh toán sớm, Vay 70% HTLS 0% 18/24/30/36T, Vay lãi cố định.
   GPPTG.html(u) · GPPTG.xlsx(u) · GPPTG.pdf(u) · GPPTG.png(u). Không áp dụng voucher. */
(function () {
  "use strict";
  var PR = window.GPPricing; if (!PR) return;
  var CS = PR.CSBH, D = PR.fmtDate, R = Math.round;
  var nd = function (v) { return v == null || v === "" ? "" : typeof v === "number" ? R(v).toLocaleString("vi-VN") : v; };
  var pc = function (v, d) { return (v * 100).toLocaleString("vi-VN", { minimumFractionDigits: d == null ? 1 : d, maximumFractionDigits: 2 }) + "%"; };
  var m2 = function (v) { return v == null || v === "" ? "" : (+v).toLocaleString("vi-VN", { minimumFractionDigits: 1, maximumFractionDigits: 1 }); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var VER = { XL: "CSBH V17", GX: "CSBH V16", VIP: "CSBH V06" };
  var QUY = { XL: "QUỸ XÂY LUÔN", GX: "QUỸ GIÃN XÂY", VIP: "QUỸ VIP" };
  var B = function () { return (window.SITE && window.SITE.brand) || {}; };
  var opts = function (u) { var q = window.GPQuote.getQ(u); return q.opt || {}; };

  /* ---------- dữ liệu cho 1 phương án ---------- */
  function plan(u, key, term) {
    var o = opts(u), x = {}; for (var k in o) x[k] = o[k];
    if (key === "loan0") x.term = term; if (key === "fixed") x.fixedTerm = term || o.fixedTerm || 24;
    var r = PR.calc(u, key, x), T = PR.parseDate(o.T) || new Date(), gx = u.pol === "GX", vip = u.pol === "VIP", ver = VER[u.pol] || VER.XL;
    var P = { u: u, key: key, r: r, T: T, gx: gx, vip: vip, ver: ver, loan: key === "loan0" || key === "fixed" };
    P.title = "PTG TẠM TÍNH " + (QUY[u.pol] || QUY.XL) + " DỰ ÁN VINHOMES GREEN PARADISE - CẦN GIỜ";
    P.sub = "Theo " + ver + " ngày " + CS.date + " - CK TTS " + pc(CS.early) + "; HTLS 0% 18/24/30/36 tháng";
    P.pa = key === "loan0" ? "Vay " + r.term + "T" : key === "fixed" ? "Vay LS cố định " + r.fixedTerm + "T" : "";
    P.name = key === "std" ? "Tien do chuan" : key === "early" ? "Thanh toan som" : key === "loan0" ? "Vay " + r.term + "T" : "Vay LS co dinh " + r.fixedTerm + "T";
    // II. chính sách
    var rows = [];
    if (key === "std") rows.push(["PATT chuẩn (Giá gốc)", pc(0), "-"]);
    if (key === "early") rows.push(["CK thanh toán sớm (thanh toán đủ trong 30 ngày)", pc(CS.early), r.early]);
    if (key === "loan0") rows.push(["Tăng giá PA HTLS " + r.term + " tháng", pc(r.plusRate), r.plus]);
    if (key === "fixed") rows.push(["PA vay lãi suất cố định " + pc(r.rate || 0) + "/năm (" + r.fixedTerm + " tháng)", pc(0), "-"]);
    rows.push(["CK bảo lãnh ngân hàng", r.guar ? pc(CS.guarantee) : pc(0), r.guar || "-"]);
    var vcKey = o.vinclub || "none";
    rows.push(["VinClub", vcKey === "none" ? "Không có VinClub" : CS.vinclubName[vcKey] + " " + pc(r.vcRate, 2), r.vc || "-"]);
    P.pol = rows; P.rateHead = key === "loan0" ? "TỶ LỆ TĂNG GIÁ" : "TỶ LỆ CHIẾT KHẤU";
    var tot = [["TỔNG GIÁ SAU ÁP DỤNG CHÍNH SÁCH" + (gx ? " (ĐẤT & TM)" : vip ? " (ĐÃ GỒM VAT)" : ""), r.net, "g"]];
    if (!vip) tot.push(["Thuế VAT", r.vat, "i"]);
    if (gx) tot.push(["Giá trị xây dựng (gồm VAT & KPBT)", r.xdTot, "i"]); else tot.push(["Kinh phí bảo trì", r.kp, "i"]);
    tot.push(["TỔNG GIÁ (GỒM VAT) SAU CHIẾT KHẤU", gx ? r.P + r.xdTot - (u.xd ? u.xd[2] || 0 : 0) : r.P, ""]);
    tot.push(["TỔNG GIÁ (GỒM VAT & KPBT) SAU CHIẾT KHẤU", r.total, "g"]);
    P.tot = tot;
    // III. tiến độ
    P.head = "III. TIẾN ĐỘ " + (key === "std" ? "THANH TOÁN CHUẨN" : key === "early" ? "THANH TOÁN SỚM" : key === "loan0" ? "PA VAY NH 70% - HTLS 0% 18/24/30/36 THÁNG" : "PA VAY NH 70% - LÃI SUẤT CỐ ĐỊNH " + pc(r.rate || 0) + "/NĂM") + " - " + ver;
    P.sched = r.schedule.map(function (s, i) {
      var lb = s.label, isD = s.date instanceof Date, dd = isD ? R((s.date - T) / 864e5) : null, when, rate = "";
      var m = /\(([^)]*)\)/.exec(lb); if (m) rate = m[1].replace("phí bảo trì", "KPBT");
      if (i === 0) { when = "Cọc và ký TTĐC (T)"; rate = ""; }
      else if (/nhận nhà|bàn giao/i.test(lb)) { when = "Theo thông báo bàn giao CĐT"; if (/phí bảo trì$/i.test(lb)) rate = "100% KPBT"; }
      else if (/ký hđcn/i.test(lb)) when = "Ký HĐCN (dự kiến)";
      else if (/ký hợp đồng/i.test(lb)) { when = "T+" + dd + " ngày - ký HĐCN (D)"; if (!rate) rate = "15%"; }
      else if (/còn lại/i.test(lb)) { when = "T+" + dd + " ngày - thanh toán sớm phần còn lại"; rate = "Thanh toán đủ giá mua"; }
      else if (/vốn tự có/i.test(lb)) when = "T+" + dd + " ngày - vốn tự có";
      else if (s.kind === "bank") when = "T+" + dd + " ngày - ngân hàng giải ngân";
      else when = "T+" + dd + " ngày";
      if (i === 1 && rate === "15%") rate = "15% (gồm cọc)";
      return { lan: "Lần " + (i + 1), when: when, date: isD ? (/bàn giao|nhận nhà/i.test(lb) ? "Dự kiến " + D(s.date) : D(s.date)) : String(s.date), rate: rate, amt: s.kind === "bank" ? null : s.amount, bank: s.kind === "bank" ? s.amount : null };
    });
    if (gx && r.xdSchedule) P.xd = r.xdSchedule.map(function (s, i) { return { lan: "XD " + (i + 1), when: s.label.replace("Phần xây dựng – ", "Phần xây dựng "), date: s.date, rate: "", amt: s.amount, bank: null }; });
    P.sum = r.total;
    if (key === "fixed") P.note = "Lãi suất cố định " + pc(r.rate) + "/năm trên khoản vay ≈ " + nd(r.monthly) + " đ/tháng trong " + r.fixedTerm + " tháng (KH tự trả); phần lãi vượt mức này do CĐT/NĐT hỗ trợ.";
    if (key === "loan0") P.note = "Hỗ trợ lãi suất 0% trong " + r.term + " tháng kể từ ngày giải ngân đầu tiên; khoản vay theo phê duyệt của ngân hàng.";
    return P;
  }
  function plans(u) {
    var o = opts(u), L = [plan(u, "std"), plan(u, "early")];
    Object.keys(CS.htls0).forEach(function (t) { L.push(plan(u, "loan0", +t)); });
    L.push(plan(u, "fixed", +(o.fixedTerm || 24)));
    return L;
  }

  /* ---------- HTML (để xem / xuất ảnh, PDF) ---------- */
  var CSS = '.ptg{font-family:Arial,Helvetica,sans-serif;color:#111;background:#fff;width:1060px;padding:0}' +
    '.ptg *{box-sizing:border-box;line-height:1.25;letter-spacing:normal;text-transform:none}' +
    '.ptg table{width:100%;border-collapse:collapse;table-layout:fixed;margin:0}' +
    '.ptg td{border:1px solid #bfbfbf;padding:6px 8px;font-size:13px;vertical-align:middle;height:30px}' +
    '.ptg .tt td{background:#c62828;color:#fff;font-weight:700;font-size:19px;text-align:center;height:44px;border-color:#a51f1f}' +
    '.ptg .st td{background:#1e5b45;color:#e8f3ec;font-style:italic;font-size:12.5px;text-align:center;height:26px}' +
    '.ptg .sec td.h{background:#1e5b45;color:#fff;font-weight:700;font-size:13px}' +
    '.ptg .hd td{background:#fbe8c4;font-weight:700;text-align:center}' +
    '.ptg .c{text-align:center}.ptg .r{text-align:right}.ptg .b{font-weight:700}' +
    '.ptg .gr td{background:#a9d4a5;font-weight:700}.ptg .tot td{background:#1e5b45;color:#fff;font-weight:700}' +
    '.ptg .yel{background:#fff38a!important;font-size:12px;color:#333}' +
    '.ptg .xd td{background:#f3f7f4}.ptg .nt td{font-size:12px;color:#444;font-style:italic;border:none;padding-top:8px}' +
    '.ptg .ad td{border:none;font-size:12.5px;color:#1e5b45;font-weight:700;padding-top:2px}';
  function html(P) {
    var u = P.u, r = P.r, L = P.loan, h = [];
    var tr = function (cls, cells) { h.push("<tr" + (cls ? ' class="' + cls + '"' : "") + ">" + cells + "</tr>"); };
    var td = function (v, a, cls) { return "<td" + (a ? ' colspan="' + a + '"' : "") + (cls ? ' class="' + cls + '"' : "") + ">" + (v == null ? "" : v) + "</td>"; };
    h.push('<div class="ptg"><table><colgroup><col style="width:11%"><col style="width:17%"><col style="width:16%"><col style="width:16%"><col style="width:13%"><col style="width:14%"><col style="width:13%"></colgroup>');
    tr("tt", td(esc(P.title), 7)); tr("st", td(esc(P.sub), 7));
    tr("sec", td("I. THÔNG TIN CĂN", 2, "h") + td("", 5));
    tr("hd", td("Mã căn") + td("Diện tích đất") + td("Diện tích xây dựng") + td("TCBG") + td(L ? "PA vay" : "") + td(P.gx ? "Giá đất & TM chưa VAT" : P.vip ? "Giá gốc (gồm VAT)" : "Giá chưa VAT") + td("Giá FULL"));
    tr("", td(esc(u.code), 0, "c b") + td(m2(u.land), 0, "c b") + td(u.build ? m2(u.build) : "", 0, "c b") + td(esc(u.fin || u.tcbg || ""), 0, "c b") + td(esc(P.pa), 0, "c b") + td(nd(r.G), 0, "r b") + td(nd(r.listed), 0, "r b"));
    tr("sec", td("II. CHƯƠNG TRÌNH CHIẾT KHẤU", 2, "h") + td("", 5));
    tr("hd", td("STT") + td("CHÍNH SÁCH", 2) + td(P.rateHead) + td("Thành tiền", 2) + td(""));
    P.pol.forEach(function (p, i) { tr("", td(i + 1, 0, "c") + td(esc(p[0]), 2) + td(esc(p[1]), 0, "c") + td(nd(p[2]), 2, "r") + td("")); });
    P.tot.forEach(function (t) { tr(t[2] === "g" ? "gr" : "", td((t[2] === "i" ? "&nbsp;&nbsp;" : "") + esc(t[0]), 4, t[2] === "i" ? "" : "b") + td(nd(t[1]), 2, "r" + (t[2] === "i" ? "" : " b")) + td("")); });
    tr("sec", td(esc(P.head), 7, "h"));
    tr("hd", td("Đợt TT") + td("Thời hạn", 2) + td("Ngày thanh toán") + td("Tỉ lệ nộp") + td(L ? "Số tiền VTC" : "Số tiền") + td(L ? "NH giải ngân" : ""));
    P.sched.forEach(function (s) { tr("", td(s.lan, 0, "c") + td(esc(s.when), 2) + td(esc(s.date), 0, "c") + td(esc(s.rate), 0, "c") + td(nd(s.amt), 0, "r" + (s.bank ? "" : " b")) + td(nd(s.bank), 0, "r b")); });
    if (P.xd) { tr("sec", td("PHẦN GIÁ TRỊ XÂY DỰNG – THU THEO TIẾN ĐỘ XÂY DỰNG (" + nd(r.xdTot) + " đ)", 7, "h")); P.xd.forEach(function (s) { tr("xd", td(s.lan, 0, "c") + td(esc(s.when), 3) + td(esc(s.date), 0, "c") + td(nd(s.amt), 0, "r b") + td("")); }); }
    tr("tot", td("Tổng cộng", 5, "c") + td(nd(P.sum), 2, "r"));
    if (P.note) tr("nt", td(esc(P.note), 7));
    tr("nt", td("Phiếu tạm tính tham khảo do chuyên viên tư vấn lập; ngày đến hạn là dự kiến, giá và tiến độ chính thức theo hợp đồng ký với CĐT/NĐT. Ngày lập: " + D(new Date()) + ".", 7));
    var b = B(); tr("ad", td("Chuyên viên tư vấn: " + esc(b.consultant || "") + " · Hotline/Zalo: " + esc(b.hotline || "") + (b.hotline2 ? " – " + esc(b.hotline2) : ""), 7));
    h.push("</table></div>");
    return h.join("");
  }

  /* ---------- Excel ---------- */
  function load(src) { return new Promise(function (ok, no) { var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = function () { no(new Error("Không tải được " + src)); }; document.head.appendChild(s); }); }
  function xlsx(u) {
    return (window.ExcelJS ? Promise.resolve() : load("lib/exceljs.min.js")).then(function () {
      var wb = new window.ExcelJS.Workbook(); wb.creator = B().name || ""; wb.created = new Date();
      var F = function (c) { return { type: "pattern", pattern: "solid", fgColor: { argb: c } }; };
      var BOR = { style: "thin", color: { argb: "FFBFBFBF" } }, NUM = "#,##0";
      plans(u).forEach(function (P) {
        var ws = wb.addWorksheet(P.name, { pageSetup: { paperSize: 9, orientation: "landscape", fitToPage: true, fitToWidth: 1, fitToHeight: 1, margins: { left: 0.3, right: 0.3, top: 0.4, bottom: 0.4, header: 0, footer: 0 } }, views: [{ showGridLines: false }] });
        ws.columns = [12, 26, 22, 20, 18, 20, 20].map(function (w) { return { width: w }; });
        var n = 0;
        var put = function (cells, style) {
          n++; var row = ws.getRow(n), col = 1;
          cells.forEach(function (c) {
            var o = typeof c === "object" && c !== null && !(c instanceof Date) ? c : { v: c }, span = o.s || 1, cell = row.getCell(col);
            if (span > 1) ws.mergeCells(n, col, n, col + span - 1);
            cell.value = o.v === "" ? null : o.v;
            if (typeof o.v === "number") cell.numFmt = o.n1 ? "#,##0.0" : NUM;
            cell.alignment = { vertical: "middle", horizontal: o.a || (typeof o.v === "number" ? "right" : "left"), wrapText: true };
            cell.font = { name: "Arial", size: 10, bold: !!o.b, italic: !!o.i, color: { argb: o.fc || "FF111111" } };
            if (o.f) cell.fill = F(o.f);
            for (var k = col; k < col + span; k++) { var cc = row.getCell(k); cc.border = { top: BOR, left: BOR, bottom: BOR, right: BOR }; if (o.f) cc.fill = F(o.f); }
            col += span;
          });
          row.height = (style && style.h) || 20; return row;
        };
        var r = P.r, L = P.loan, G = "FF1E5B45", H = "FFFBE8C4", GR = "FFA9D4A5", W = "FFFFFFFF";
        var num = function (v) { return typeof v === "number" ? R(v) : v; };
        put([{ v: P.title, s: 7, a: "center", b: true, f: "FFC62828", fc: W }], { h: 30 }); ws.getCell(n, 1).font = { name: "Arial", size: 14, bold: true, color: { argb: W } };
        put([{ v: P.sub, s: 7, a: "center", i: true, f: G, fc: W }]);
        put([{ v: "I. THÔNG TIN CĂN", s: 2, b: true, f: G, fc: W }, { v: "", s: 5 }]);
        put(["Mã căn", "Diện tích đất", "Diện tích xây dựng", "TCBG", L ? "PA vay" : "", P.gx ? "Giá đất & TM chưa VAT" : P.vip ? "Giá gốc (gồm VAT)" : "Giá chưa VAT", "Giá FULL"].map(function (t) { return { v: t, a: "center", b: true, f: H }; }));
        put([{ v: P.u.code, a: "center", b: true }, { v: +P.u.land || null, a: "center", b: true, n1: 1 }, { v: P.u.build ? +P.u.build : null, a: "center", b: true, n1: 1 }, { v: P.u.fin || P.u.tcbg || "", a: "center", b: true }, { v: P.pa, a: "center", b: true }, { v: num(r.G), b: true }, { v: num(r.listed), b: true }]);
        put([{ v: "II. CHƯƠNG TRÌNH CHIẾT KHẤU", s: 2, b: true, f: G, fc: W }, { v: "", s: 5 }]);
        put([{ v: "STT", a: "center", b: true, f: H }, { v: "CHÍNH SÁCH", s: 2, a: "center", b: true, f: H }, { v: P.rateHead, a: "center", b: true, f: H }, { v: "Thành tiền", s: 2, a: "center", b: true, f: H }, { v: "", f: H }]);
        P.pol.forEach(function (p, i) { put([{ v: i + 1, a: "center" }, { v: p[0], s: 2 }, { v: p[1], a: "center" }, { v: num(p[2]), s: 2, a: "right" }, ""]); });
        P.tot.forEach(function (t) { var g = t[2] === "g"; put([{ v: (t[2] === "i" ? "   " : "") + t[0], s: 4, b: t[2] !== "i", f: g ? GR : null }, { v: num(t[1]), s: 2, b: t[2] !== "i", f: g ? GR : null }, { v: "", f: g ? GR : null }]); });
        put([{ v: P.head, s: 7, b: true, f: G, fc: W }]);
        put(["Đợt TT", { v: "Thời hạn", s: 2 }, "Ngày thanh toán", "Tỉ lệ nộp", L ? "Số tiền VTC" : "Số tiền", L ? "NH giải ngân" : ""].map(function (t) { var o = typeof t === "object" ? t : { v: t }; o.a = "center"; o.b = true; o.f = H; return o; }));
        P.sched.forEach(function (s) { put([{ v: s.lan, a: "center" }, { v: s.when, s: 2 }, { v: s.date, a: "center" }, { v: s.rate, a: "center" }, { v: num(s.amt), b: !s.bank }, { v: num(s.bank), b: true }]); });
        if (P.xd) { put([{ v: "PHẦN GIÁ TRỊ XÂY DỰNG – THU THEO TIẾN ĐỘ XÂY DỰNG", s: 7, b: true, f: G, fc: W }]); P.xd.forEach(function (s) { put([{ v: s.lan, a: "center" }, { v: s.when, s: 3 }, { v: s.date, a: "center" }, { v: num(s.amt), b: true }, ""]); }); }
        put([{ v: "Tổng cộng", s: 5, a: "center", b: true, f: G, fc: W }, { v: num(P.sum), s: 2, b: true, f: G, fc: W }], { h: 24 });
        if (P.note) { n++; ws.mergeCells(n, 1, n, 7); var c1 = ws.getCell(n, 1); c1.value = P.note; c1.font = { name: "Arial", size: 9, italic: true }; c1.alignment = { wrapText: true }; ws.getRow(n).height = 28; }
        n++; ws.mergeCells(n, 1, n, 7); var c2 = ws.getCell(n, 1); c2.value = "Phiếu tạm tính tham khảo do chuyên viên tư vấn lập; giá và tiến độ chính thức theo hợp đồng ký với CĐT/NĐT. Ngày lập: " + D(new Date()); c2.font = { name: "Arial", size: 9, italic: true }; c2.alignment = { wrapText: true }; ws.getRow(n).height = 26;
        var b = B(); n++; ws.mergeCells(n, 1, n, 7); var c3 = ws.getCell(n, 1); c3.value = "Chuyên viên tư vấn: " + (b.consultant || "") + " · Hotline/Zalo: " + (b.hotline || "") + (b.hotline2 ? " – " + b.hotline2 : ""); c3.font = { name: "Arial", size: 10, bold: true, color: { argb: G } };
      });
      return wb.xlsx.writeBuffer().then(function (buf) {
        return save("PTG-" + u.code + ".xlsx", new Blob([buf], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" })).then(function (m) { return m || "Đã tải file Excel PTG " + u.code; });
      });
    });
  }

  /* ---------- ảnh / PDF ---------- */
  function shot(P) {
    var host = document.createElement("div"); host.style.cssText = "position:fixed;left:-12000px;top:0;z-index:-1;background:#fff";
    host.innerHTML = "<style>" + CSS + "</style>" + html(P); document.body.appendChild(host);
    var el = host.querySelector(".ptg"), w = el.offsetWidth, h = el.offsetHeight;
    return new Promise(function (ok, no) {
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '"><foreignObject x="0" y="0" width="' + w + '" height="' + h + '"><div xmlns="http://www.w3.org/1999/xhtml"><style>' + CSS + "</style>" + new XMLSerializer().serializeToString(el) + "</div></foreignObject></svg>";
      var img = new Image(), S = 2;
      img.onload = function () { try { var c = document.createElement("canvas"); c.width = w * S; c.height = h * S; var g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.scale(S, S); g.drawImage(img, 0, 0); c.toDataURL("image/jpeg", 0.5); ok(c); } catch (e) { no(e); } };
      img.onerror = function () { no(new Error("Không dựng được ảnh phiếu")); };
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    }).then(function (c) { host.remove(); return c; }, function (e) { host.remove(); throw e; });
  }
  function shots(u) { return plans(u).reduce(function (p, P) { return p.then(function (a) { return shot(P).then(function (c) { a.push({ P: P, c: c }); return a; }); }); }, Promise.resolve([])); }
  function save(name, blob) { return window.GPQuote.saveFile(name, blob); }
  function pdf(u) {
    return Promise.all([shots(u), window.jspdf ? null : load("lib/jspdf.umd.min.js")]).then(function (x) {
      var J = new window.jspdf.jsPDF({ unit: "mm", format: "a4", orientation: "landscape", compress: true });
      x[0].forEach(function (s, i) {
        if (i) J.addPage("a4", "landscape");
        var c = s.c, mw = 281, mh = 194, k = Math.min(mw / c.width, mh / c.height), w = c.width * k, h = c.height * k;
        J.addImage(c.toDataURL("image/jpeg", 0.92), "JPEG", (297 - w) / 2, 8, w, h, undefined, "FAST");
      });
      return save("PTG-" + u.code + ".pdf", J.output("blob")).then(function (m) { return m || "Đã tải PDF PTG " + u.code; });
    });
  }
  function png(u) {
    return shots(u).then(function (a) {
      return a.reduce(function (p, s, i) { return p.then(function () { return new Promise(function (ok) { s.c.toBlob(function (b) { save("PTG-" + u.code + "-" + (i + 1) + "-" + s.P.name.replace(/\s+/g, "-") + ".png", b).then(ok, ok); }, "image/png"); }); }); }, Promise.resolve())
        .then(function () { return "Đã tải " + a.length + " ảnh PTG " + u.code; });
    });
  }
  window.GPPTG = { plans: plans, html: html, css: CSS, xlsx: xlsx, pdf: pdf, png: png };
})();
