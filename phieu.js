/* Phiếu tính giá cho khách (2 trang A4) theo mẫu SX5-28 / SX3-35 / SX3-23.
   GPPhieu.pdf(u)  → tải PDF    GPPhieu.png(u) → tải ảnh từng trang    GPPhieu.html(u) → HTML các trang */
(function () {
  "use strict";
  var PR = window.GPPricing; if (!PR) return;
  var CS = PR.CSBH, D = PR.fmtDate, R = Math.round;
  var B = function () { return (window.SITE && window.SITE.brand) || {}; };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var nd = function (v) { return R(v).toLocaleString("vi-VN"); };
  var neg = function (v) { return v ? "−" + nd(v) : "–"; };
  var tyr = function (v) { return (R(v / 1e7) / 100).toLocaleString("vi-VN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " tỷ"; };
  var pc = function (v) { return (v * 100).toLocaleString("vi-VN", { maximumFractionDigits: 2 }) + "%"; };
  var TYPE = { "Liền kề": "Nhà liền kề", "Song lập": "Biệt thự song lập", "Đơn lập": "Biệt thự đơn lập", "Shophouse": "Shophouse" };
  var LOGO = '<svg viewBox="0 0 46 46" width="100%" height="100%"><rect width="46" height="46" rx="10" fill="#0f3b2e" stroke="#d9b768" stroke-width="1.2"/><path d="M10 22 L23 11 L36 22" fill="none" stroke="#d9b768" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 29 q4.3 -4 8.6 0 t8.6 0 t8.6 0" fill="none" stroke="#d9b768" stroke-width="2.6" stroke-linecap="round"/><path d="M10 35.5 q4.3 -4 8.6 0 t8.6 0 t8.6 0" fill="none" stroke="#b8913f" stroke-width="2.2" stroke-linecap="round"/></svg>';

  var CSS = '.phx{font-family:Helvetica,Arial,"Segoe UI",sans-serif;color:#1d2421;-webkit-font-smoothing:antialiased}' +
    '.phx,.phx *{box-sizing:border-box;line-height:1.3;font-family:Helvetica,Arial,"Segoe UI",sans-serif;letter-spacing:normal;text-transform:none}' +
    '.phx h1,.phx h2,.phx h3,.phx h4,.phx p{margin:0;font-weight:700}.phx p{font-weight:400}.phx table{margin:0;border-spacing:0;border-collapse:collapse}.phx td,.phx th{line-height:1.2!important;vertical-align:middle;height:auto}' +
    '.pg{width:794px;height:1123px;background:#fff;position:relative;overflow:hidden;margin:0 auto 18px;box-shadow:0 2px 12px rgba(0,0,0,.12)}' +
    '.hd{background:#0d3b2c;color:#fff;padding:22px 44px 22px 34px;display:flex;align-items:center;gap:22px;border-bottom:4px solid #c9a24a;height:122px}' +
    '.hd .lg{width:110px;display:flex;flex-direction:column;align-items:center;gap:6px;padding-right:20px;border-right:1px solid rgba(217,183,104,.45)}' +
    '.hd .lg .m{width:62px;height:62px}.hd .lg small{font-size:9.5px;letter-spacing:.06em;color:#e7d6a8;text-align:center;line-height:1.25;font-weight:700}' +
    '.hd .t{flex:1}.hd .ey{font-size:11.5px;letter-spacing:.22em!important;color:#d9b768;font-weight:700}.hd h1{font-size:30px;margin:6px 0 6px;font-weight:700;color:#fff}.hd .s{font-size:12.5px;color:#d6e2db}' +
    '.hd .r{text-align:right;font-size:12px;color:#d6e2db;line-height:1.7}.hd .r b{color:#fff}' +
    '.bd{padding:16px 44px 0}' +
    '.cards4{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}' +
    '.ic{background:#eef4f0;border-radius:10px;padding:10px 13px;min-height:68px}.ic.g{background:#fdf3df}' +
    '.ic .k{font-size:10.5px;letter-spacing:.06em!important;font-weight:700;color:#5d6a63}.ic.g .k{color:#a06c12}.ic .v{font-size:15px;font-weight:700;margin:4px 0 2px}.ic .n{font-size:11.5px;color:#5d6a63;line-height:1.35}.ic.g .n{color:#a06c12}' +
    '.hl{border:2px solid #e2b04a;background:#fff9ec;border-radius:12px;padding:12px 18px 4px;margin:12px 0 0}.hl h3{margin:0 0 7px;font-size:14px;color:#8a5a12;letter-spacing:.04em}' +
    '.hl .g{display:grid;grid-template-columns:1fr 1fr;gap:4px 26px}.hl .it{display:flex;gap:10px;align-items:flex-start;margin-bottom:6px}' +
    '.hl .ck{width:20px;height:20px;border-radius:50%;background:#c98a1a;color:#fff;text-align:center;font-size:12px;line-height:20px!important;flex:none;margin-top:1px;font-weight:700}' +
    '.hl b{font-size:13px;display:block;margin-bottom:2px}.hl span{display:block;font-size:11.5px;color:#5d5a4f;line-height:1.35}' +
    '.h2r{display:flex;justify-content:space-between;align-items:baseline;margin:12px 0 8px}.h2r h2{font-size:19px;margin:0;color:#0d3b2c}.h2r small{font-size:11px;color:#6b6b5e}' +
    '.opts{display:grid;grid-template-columns:1fr 1fr;gap:10px}' +
    '.op{border:1.4px solid #dcdcd4;border-radius:12px;padding:10px 16px 8px;position:relative}.op.best{border:2px solid #c98a1a;background:#fff9ec}' +
    '.op .bg{position:absolute;top:-10px;right:16px;background:#c98a1a;color:#fff;font-size:10.5px;font-weight:700;letter-spacing:.05em;padding:3px 10px;border-radius:7px}' +
    '.op .t{font-size:12px;font-weight:700;color:#0d3b2c;letter-spacing:.02em}.op .s{font-size:12.5px;color:#5d5a4f;margin:3px 0 2px}' +
    '.op .p{font-size:25px;font-weight:700;letter-spacing:-.01em;margin:2px 0 5px}.op.best .p{color:#c8102e}' +
    '.sv{display:inline-block;background:#fde58a;color:#1f5e2a;font-weight:700;font-size:12.5px;padding:4px 10px;border-radius:6px;line-height:1.2!important}' +
    '.or{color:#a35a00;font-weight:700;font-size:12.5px}.gr{color:#1f7a3a;font-weight:700;font-size:12.5px}' +
    '.vp{display:inline-block;background:#efe6f5;color:#5b2d82;font-weight:700;font-size:11px;padding:3px 8px;border-radius:6px;margin-top:6px;line-height:1.2!important}' +
    '.pt{width:100%;border-collapse:collapse;font-size:11.5px}.pt th{background:#e3efe8;text-align:right;padding:6px 8px;font-size:11.5px}.pt th:first-child{text-align:left;font-weight:600}' +
    '.pt td{padding:3px 8px;text-align:right;border-bottom:1px solid #ecece6;white-space:nowrap}.pt td:first-child{text-align:left;white-space:normal}' +
    '.pt .y td{background:#fdf6d8}.pt .y td:first-child{font-weight:700}.pt .y td.v{color:#1f7a3a;font-weight:700}' +
    '.pt .b td{font-weight:700}.pt .tt td{background:#fdf3df;font-weight:700;font-size:12px;padding:7px 8px;border-bottom:2px solid #c98a1a}' +
    '.pt .vu td{background:#f6eff9;color:#5b2d82;font-weight:700}.pt .vu2 td{background:#f6eff9;font-weight:700;border-bottom:2px solid #5b2d82}' +
    '.ft{position:absolute;left:44px;right:44px;bottom:20px;display:flex;justify-content:space-between;font-size:11px;color:#6b6b5e;border-top:1px solid #ecece6;padding-top:12px}' +
    '.hd2{background:#0d3b2c;color:#fff;padding:14px 44px 14px 34px;display:flex;align-items:center;gap:16px;border-bottom:4px solid #c9a24a;height:70px}' +
    '.hd2 .m{width:46px;height:46px}.hd2 h1{font-size:21px;margin:0;flex:1;color:#fff}.hd2 .r{font-size:12px;color:#d6e2db}' +
    '.sch{display:grid;grid-template-columns:1fr 1fr;gap:12px}' +
    '.sc{border:1.4px solid #dcdcd4;border-radius:12px;padding:11px 14px 10px}.sc.best{border:2px solid #c98a1a;background:#fff9ec}' +
    '.sc .t{font-size:12px;font-weight:700;color:#0d3b2c}.sc .p{font-size:19px;font-weight:700;margin:2px 0 6px}.sc.best .p{color:#c8102e}' +
    '.st{width:100%;border-collapse:collapse;font-size:11px}.st th{background:#e3efe8;padding:5px 7px;text-align:left;font-weight:600}.st th:last-child,.st td:last-child{text-align:right}' +
    '.st td{padding:3px 7px;border-bottom:1px solid #ecece6;vertical-align:middle}.st .vr td{background:#f6eff9;color:#5b2d82;font-size:10px;padding:2px 7px}.st .vr td:nth-child(2){font-weight:700}.st .vr td:last-child{color:#5b2d82}' +
    '.st .bk td{background:#eef4f0}.st.sm td{padding:2px 7px;font-size:10.5px}.st.sm th{padding:3px 7px}' +
    '.vb{background:#efe6f5;color:#5b2d82;font-weight:700;font-size:10.5px;border-radius:8px;padding:5px 9px;margin-top:6px}' +
    '.nt{font-size:10px;color:#6b6b5e;margin-top:5px}' +
    '.lu{background:#f4f4ef;border-radius:12px;padding:10px 16px;margin-top:12px;font-size:10.5px;line-height:1.45;color:#3d3a30}.lu h4{margin:0 0 4px;color:#0d3b2c;font-size:13px}.lu p{margin:0 0 4px}' +
    '.ad{border:1.4px solid #dcdcd4;border-radius:12px;padding:9px 16px;margin-top:10px;display:flex;align-items:center;justify-content:space-between}' +
    '.ad small{font-size:10px;letter-spacing:.08em;color:#6b6b5e;font-weight:700}.ad b{display:block;font-size:15px;margin-top:2px}.ad .ph{font-size:15px;font-weight:700;color:#0d3b2c}.ad .pg2{font-size:11px;color:#6b6b5e}';

  function info(u) {
    var o0 = window.GPQuote.getQ(u).opt || {}, q = PR.quote(u, Object.assign({}, o0, { voucher: true })), o = q.opt || {}, T = PR.parseDate(o.T) || new Date();
    var sync = (window.GP_SHEET && window.GP_SHEET.sync || "").split(" ").pop();
    var hd = u.hdate || CS.handover[u.pol] || null;
    var K = [["early", "CÁCH 1 · THANH TOÁN SỚM", "Trả gần như toàn bộ trong 30 ngày, không vay"],
      ["std", "CÁCH 2 · TRẢ THEO TIẾN ĐỘ", u.pol === "GX" ? "Chia 6 đợt phần đất & tiện ích, không vay" : "Chia 6 đợt đến khi nhận nhà, không vay"],
      ["loan0", "CÁCH 3 · VAY 70%, LÃI 0% TRONG " + q.loan0.term + " THÁNG", ""],
      ["fixed", "CÁCH 4 · VAY 70%, LÃI CỐ ĐỊNH " + pc(q.fixed.rate || 0) + "/NĂM", ""]];
    var best = K.reduce(function (a, k) { return q[k[0]].total < q[a].total ? k[0] : a; }, "early");
    return { q: q, T: T, sync: sync, hd: hd, K: K, best: best, gx: u.pol === "GX", vip: u.pol === "VIP" };
  }

  function page1(u, I) {
    var q = I.q, b = B(), e = q.early, l0 = q.loan0, listed = e.listed;
    var hl = [];
    if (e.voucher) hl.push(["Voucher 30% trả ngay " + tyr(e.voucher), "Thanh toán sớm: voucher trả 30% giá trị nhà, tiền mặt tự trả còn " + tyr(e.cash) + "."]);
    hl.push(["Thanh toán sớm tiết kiệm " + tyr(e.save), "Chiết khấu 7,5% vào giá" + (I.gx ? " phần đất & tiện ích" : "") + " + 0,5% ưu đãi bảo lãnh."]);
    hl.push(["Vay 70%: chỉ cần cọc 300 triệu", l0.voucher ? "Voucher trả phần vốn tự có (≈" + tyr(l0.voucher) + "), ngân hàng giải ngân 70%." : "Tự trả 30% (≈" + tyr(l0.own) + "), ngân hàng giải ngân 70%."]);
    var land = +u.land || 0, fin = u.fin || (I.gx ? "Giãn xây" : u.tcbg) || "";
    if (land >= 100 && /liền kề/i.test(u.type)) hl.push(["Lô rộng " + String(land).replace(".", ",") + " m²" + (I.hd ? " – nhận nhà " + I.hd : ""), "Rộng hơn " + R((land / 75 - 1) * 100) + "% so với lô liền kề 75 m² phổ biến."]);
    else hl.push([I.hd ? "Nhận nhà " + I.hd : "Bàn giao theo thông báo", (I.gx ? "Giãn xây" : "Xây luôn") + (fin && !I.gx ? ", bàn giao " + fin.toLowerCase() : "") + " · " + (TYPE[u.type] || u.type) + " " + String(land).replace(".", ",") + " m²."]);
    var cards = I.K.map(function (k) {
      var r = q[k[0]], best = k[0] === I.best, sub = k[2], extra = "";
      if (k[0] === "loan0" || k[0] === "fixed") sub = "Tự trả khoảng " + tyr(r.own) + " · Ngân hàng giải ngân " + tyr(r.loan);
      if (k[0] === "early" || k[0] === "std") extra = r.save > 0 ? '<span class="sv">▼ Tiết kiệm ' + nd(r.save) + " đ so với giá niêm yết</span>" : "";
      if (k[0] === "loan0") extra = '<div class="or">Không trả lãi ' + r.term + " tháng · giá cao hơn " + pc(r.plusRate) + " giá gốc</div>";
      if (k[0] === "fixed") extra = '<div class="gr">Lãi khoảng ' + (r.monthly / 1e6).toLocaleString("vi-VN", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + " triệu/tháng trong " + r.fixedTerm + " tháng</div>";
      return '<div class="op' + (best ? " best" : "") + '">' + (best ? '<div class="bg">GIÁ TỐT NHẤT</div>' : "") + '<div class="t">' + k[1] + '</div><div class="s">' + esc(sub) + '</div><div class="p">' + nd(r.total) + " đ</div>" + extra +
        (r.voucher ? '<div><span class="vp">Voucher ' + nd(r.voucher) + " · tự trả TM " + nd(r.cash) + "</span></div>" : "") + "</div>";
    }).join("");
    var C = I.K.map(function (k) { return q[k[0]]; });
    var row = function (label, f, cls) { return "<tr" + (cls ? ' class="' + cls + '"' : "") + "><td>" + label + "</td>" + C.map(function (r, i) { var v = f(r, i); return "<td" + (cls === "y" && v !== "–" ? ' class="v"' : "") + ">" + v + "</td>"; }).join("") + "</tr>"; };
    var anyVc = C.some(function (r) { return r.vc; }), anyV = C.some(function (r) { return r.voucher; });
    var tb = '<table class="pt"><tr><th>Đơn vị: đồng</th><th>Cách 1</th><th>Cách 2</th><th>Cách 3</th><th>Cách 4</th></tr>' +
      row(I.gx ? "Giá gốc phần đất & tiện ích (chưa VAT)" : I.vip ? "Giá gốc (đã gồm VAT)" : "Giá gốc (chưa VAT)", function (r) { return nd(r.G); }) +
      row("Cộng thêm khi vay lãi 0% (" + pc(l0.plusRate) + ")", function (r) { return r.plus ? "+" + nd(r.plus) : "–"; }) +
      row("★ Ưu đãi thanh toán sớm (7,5% vào giá)", function (r) { return neg(r.early); }, "y") +
      row("★ Ưu đãi không nhận bảo lãnh ngân hàng (0,5%)", function (r) { return neg(r.guar); }, "y") +
      (anyVc ? row("★ Ưu đãi hạng VinClub", function (r) { return neg(r.vc); }, "y") : "") +
      row(I.vip ? "Giá sau ưu đãi" : "Giá sau ưu đãi (chưa VAT)", function (r) { return nd(r.net); }, "b") +
      (I.vip ? "" : row("Thuế VAT", function (r) { return nd(r.vat); })) +
      (I.gx ? row("Giá trị xây dựng (gồm VAT, phí bảo trì)", function (r) { return nd(r.xdTot); }) : row("Phí bảo trì (nộp khi nhận nhà)", function (r) { return nd(r.kp); })) +
      row("TỔNG TIỀN PHẢI TRẢ", function (r) { return nd(r.total); }, "tt") +
      (anyV ? row("Thanh toán bằng Voucher 30% (không giảm giá)", function (r) { return neg(r.voucher); }, "vu") + row("TIỀN MẶT + VAY SAU VOUCHER", function (r) { return nd(r.cashAll); }, "vu2") : "") + "</table>";
    return '<div class="pg"><div class="hd"><div class="lg"><div class="m">' + LOGO + '</div><small>DỰ ÁN VINHOMES<br>MIỀN NAM</small></div><div class="t"><div class="ey">VINHOMES GREEN PARADISE · CẦN GIỜ</div><h1>Phiếu tính giá căn ' + esc(u.code) + '</h1><div class="s">Theo chính sách bán hàng ' + CS.date + (I.sync ? " · Bảng hàng " + I.sync : "") + '</div></div><div class="r">Ngày lập: ' + D(new Date()) + "<br>Giả định ký đặt cọc: <b>" + D(I.T) + "</b></div></div>" +
      '<div class="bd"><div class="cards4"><div class="ic"><div class="k">PHÂN KHU</div><div class="v">' + esc(u.zone || "") + '</div><div class="n">Dãy ' + esc(u.block || "") + '</div></div>' +
      '<div class="ic"><div class="k">LOẠI CĂN</div><div class="v">' + esc(TYPE[u.type] || u.type) + '</div><div class="n">Đất ' + String(u.land).replace(".", ",") + " m²" + (u.build ? " · Sàn " + String(u.build).replace(".", ",") + " m²" : "") + "</div></div>" +
      '<div class="ic"><div class="k">BÀN GIAO</div><div class="v">' + esc(fin || "Theo thông báo") + '</div><div class="n">' + (I.hd ? "Dự kiến " + I.hd : "Theo thông báo bàn giao") + "</div></div>" +
      '<div class="ic g"><div class="k">GIÁ NIÊM YẾT</div><div class="v">' + nd(listed) + ' đ</div><div class="n">Gồm VAT + phí bảo trì</div></div></div>' +
      '<div class="hl"><h3>★ ĐIỂM NỔI BẬT CỦA CĂN ' + esc(u.code) + '</h3><div class="g">' + hl.map(function (h) { return '<div class="it"><div class="ck">✓</div><div><b>' + esc(h[0]) + "</b><span>" + esc(h[1]) + "</span></div></div>"; }).join("") + "</div></div>" +
      '<div class="h2r"><h2>4 cách thanh toán cho anh/chị lựa chọn</h2><small>Tổng tiền đã gồm VAT và phí bảo trì</small></div><div class="opts">' + cards + "</div>" +
      '<div class="h2r" style="margin-top:14px"><h2 style="font-size:17px">Giá được tính như thế nào</h2></div>' + tb + "</div>" +
      '<div class="ft"><span>Lịch thanh toán chi tiết từng cách: xem trang 2</span><span>Trang 1/{N}</span></div></div>';
  }

  var LBL = { "Ký hợp đồng chuyển nhượng (15%)": "Ký hợp đồng chuyển nhượng", "Thanh toán phần còn lại (85%)": "Thanh toán phần còn lại" };
  function sched(r) {
    var used = 0, rows = "";
    r.schedule.forEach(function (s) {
      var d = s.date instanceof Date ? D(s.date) : esc(s.date), lb = LBL[s.label] || s.label;
      rows += "<tr" + (s.kind === "bank" ? ' class="bk"' : "") + "><td>" + d + "</td><td>" + esc(lb) + "</td><td>" + nd(s.amount) + "</td></tr>";
      if (s.vu) { used += s.vu; rows += '<tr class="vr"><td>Voucher</td><td>↳ −' + nd(s.vu) + "</td><td>còn TM " + nd(s.amount - s.vu) + "</td></tr>"; }
    });
    return '<table class="st"><tr><th>Ngày</th><th>Nội dung</th><th>Số tiền (đ)</th></tr>' + rows + "</table>";
  }
  function page2(u, I, N) {
    var q = I.q, b = B();
    var boxes = I.K.map(function (k) {
      var r = q[k[0]], best = k[0] === I.best, note = "";
      if (k[0] === "early") note = "Trong thời hạn thanh toán sớm đã trả gần như toàn bộ giá trị.";
      if (k[0] === "loan0") note = "Anh/chị tự trả tổng cộng " + nd(r.own) + " đ. Lãi vay 0% trong " + r.term + " tháng kể từ lần giải ngân đầu tiên.";
      if (k[0] === "fixed") note = "Anh/chị tự trả tổng cộng " + nd(r.own) + " đ. Lãi " + pc(r.rate) + "/năm trên khoản vay ≈ " + nd(r.monthly) + " đ/tháng trong " + r.fixedTerm + " tháng; phần lãi vượt mức này do chủ đầu tư/nhà đầu tư hỗ trợ.";
      return '<div class="sc' + (best ? " best" : "") + '"><div class="t">' + k[1] + (best ? " · GIÁ TỐT NHẤT" : "") + '</div><div class="p">' + nd(r.total) + " đ</div>" + sched(r) +
        (r.voucher ? '<div class="vb">Voucher thanh toán ' + nd(r.voucher) + " đ · Tiền mặt tự trả " + nd(r.cash) + " đ</div>" : "") + (note ? '<div class="nt">' + esc(note) + "</div>" : "") + "</div>";
    }).join("");
    var notes = [];
    if (q.early.voucher || q.std.voucher) notes.push("• Voucher Đặc quyền: thanh toán tối đa 30% Giá Trị Nhà (gồm VAT, không gồm phí bảo trì" + (I.gx ? " và giá trị xây dựng" : "") + "), dùng khi ký hợp đồng, chậm nhất " + CS.voucher.to + "; KHÔNG giảm giá/VAT, phần dư dùng cho căn khác; hạn chế chuyển nhượng 3 tháng; dùng cho KH/người thân theo quy định.");
    notes.push("* " + (I.hd ? "Ngày nhận nhà là dự kiến; đợt cuối thu theo thông báo bàn giao. " : "Đợt cuối thu theo thông báo bàn giao. ") + "Ngày đến hạn trùng ngày nghỉ, lễ được dời sang ngày làm việc kế tiếp.");
    notes.push("• Ưu đãi không nhận bảo lãnh ngân hàng 0,5% áp dụng theo xác nhận của chủ đầu tư/nhà đầu tư tại thời điểm ký.");
    notes.push("• Khoản vay tùy hồ sơ được ngân hàng phê duyệt; anh/chị chọn cách thanh toán khi ký đặt cọc và không đổi sau khi ký hợp đồng.");
    notes.push("• Phiếu mang tính tham khảo; giá và tiến độ chính thức theo hợp đồng ký với chủ đầu tư.");
    var xd = "";
    if (I.gx && q.std.xdSchedule) xd = '<div class="sc" style="margin-top:10px;padding:8px 14px"><div class="t">PHẦN XÂY DỰNG (TRẢ RIÊNG THEO TIẾN ĐỘ XÂY) · ' + nd(q.std.xdTot) + ' đ</div><table class="st sm" style="margin-top:6px"><tr><th>Thời điểm</th><th>Nội dung</th><th>Số tiền (đ)</th></tr>' +
      q.std.xdSchedule.map(function (s) { return "<tr><td>" + esc(s.date) + "</td><td>" + esc(s.label) + "</td><td>" + nd(s.amount) + "</td></tr>"; }).join("") + "</table></div>";
    return '<div class="pg"><div class="hd2"><div class="m">' + LOGO + "</div><h1>Lịch thanh toán căn " + esc(u.code) + '</h1><div class="r">Ngày ký đặt cọc giả định: ' + D(I.T) + "</div></div>" +
      '<div class="bd"><div class="sch">' + boxes + "</div>" + xd + '<div class="lu"><h4>Lưu ý</h4>' + notes.map(function (n) { return "<p>" + esc(n) + "</p>"; }).join("") + "</div>" +
      '<div class="ad"><div><small>CHUYÊN VIÊN TƯ VẤN</small><b>' + esc(b.consultant || "") + '</b></div><div class="ph">' + esc(b.hotline || "") + " · Zalo</div><div class=\"pg2\">Trang 2/" + N + "</div></div></div></div>";
  }

  function html(u) {
    var I = info(u), p1 = page1(u, I), p2 = page2(u, I, 2);
    return { pages: [p1.replace("{N}", "2"), p2], I: I };
  }
  function mount(u) {
    var h = html(u), host = document.createElement("div");
    host.className = "phx"; host.style.cssText = "position:fixed;left:-12000px;top:0;width:794px;z-index:-1";
    host.innerHTML = "<style>" + CSS + "</style>" + h.pages.join("");
    document.body.appendChild(host);
    return { host: host, pages: host.querySelectorAll(".pg"), I: h.I };
  }
  var libs = {};
  function load(src) { return libs[src] || (libs[src] = new Promise(function (ok, no) { var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = function () { no(new Error("Không tải được " + src)); }; document.head.appendChild(s); })); }
  /* Chụp từng trang bằng chính trình duyệt (SVG foreignObject) → chữ sắc, đúng bố cục; lỗi thì dùng html2canvas. */
  function rasterFO(el) {
    return new Promise(function (ok, no) {
      var x = new XMLSerializer().serializeToString(el);
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="794" height="1123"><foreignObject x="0" y="0" width="794" height="1123">' +
        '<div xmlns="http://www.w3.org/1999/xhtml" class="phx" style="width:794px;height:1123px;background:#fff"><style>' + CSS.replace(/</g, "\\3c ") + ".pg{margin:0!important;box-shadow:none!important}</style>" + x + "</div></foreignObject></svg>";
      var img = new Image(), S = 2;
      img.onload = function () {
        try {
          var c = document.createElement("canvas"); c.width = 794 * S; c.height = 1123 * S;
          var g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.scale(S, S); g.drawImage(img, 0, 0);
          c.toDataURL("image/png").slice(0, 32); ok(c);
        } catch (e) { no(e); }
      };
      img.onerror = function () { no(new Error("svg")); };
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    });
  }
  function shots(u) {
    var m = mount(u), els = Array.prototype.slice.call(m.pages);
    var done = function (r) { m.host.remove(); return r; };
    var viaFO = els.reduce(function (p, el) { return p.then(function (out) { return rasterFO(el).then(function (c) { out.push(c); return out; }); }); }, Promise.resolve([]));
    return viaFO.catch(function () {
      return load("lib/html2canvas.min.js").then(function () {
        return els.reduce(function (p, el) { return p.then(function (out) { el.style.boxShadow = "none"; el.style.margin = "0"; return window.html2canvas(el, { scale: 2, backgroundColor: "#ffffff", logging: false }).then(function (c) { out.push(c); return out; }); }); }, Promise.resolve([]));
      });
    }).then(done, function (e) { done(); throw e; });
  }
  function save(name, blob) { return window.GPQuote && window.GPQuote.saveFile ? window.GPQuote.saveFile(name, blob) : Promise.resolve().then(function () { var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000); }); }
  function pdf(u) {
    return Promise.all([shots(u), load("lib/jspdf.umd.min.js")]).then(function (r) {
      var cs = r[0], J = new window.jspdf.jsPDF({ unit: "mm", format: "a4", compress: true });
      cs.forEach(function (c, i) { if (i) J.addPage(); J.addImage(c.toDataURL("image/jpeg", 0.93), "JPEG", 0, 0, 210, 297, undefined, "FAST"); });
      return save("Phieu-tinh-gia-" + u.code + ".pdf", J.output("blob")).then(function () { return "Đã tải phiếu PDF " + u.code; });
    });
  }
  function png(u) {
    return shots(u).then(function (cs) {
      return cs.reduce(function (p, c, i) { return p.then(function () { return new Promise(function (ok) { c.toBlob(function (b) { save("Phieu-tinh-gia-" + u.code + "-trang-" + (i + 1) + ".png", b).then(ok, ok); }, "image/png"); }); }); }, Promise.resolve()).then(function () { return "Đã tải " + cs.length + " ảnh phiếu " + u.code; });
    });
  }
  window.GPPhieu = { html: html, pdf: pdf, png: png, css: CSS };
})();
