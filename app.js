(function () {
  var data = window.ROUTERS || [];
  var cardsEl = document.getElementById("cards");
  var emptyEl = document.getElementById("empty");
  var countEl = document.getElementById("count");
  var searchEl = document.getElementById("search");
  var brandEl = document.getElementById("filterBrand");
  var wifiEl = document.getElementById("filterWifi");
  var modal = document.getElementById("modal");
  var modalBody = document.getElementById("modalBody");

  // 初始化筛选下拉（按数据中实际出现的值动态生成）
  function uniq(arr) { return Array.from(new Set(arr)).sort(); }
  uniq(data.map(function (r) { return r.brand; })).forEach(function (b) {
    var o = document.createElement("option"); o.value = b; o.textContent = b; brandEl.appendChild(o);
  });
  uniq(data.map(function (r) { return r.wifiStandard; })).forEach(function (w) {
    var o = document.createElement("option"); o.value = w; o.textContent = w; wifiEl.appendChild(o);
  });

  function matches(r, q, brand, wifi) {
    if (brand && r.brand !== brand) return false;
    if (wifi && r.wifiStandard !== wifi) return false;
    if (q) {
      var faqText = (r.faq || []).map(function (f) { return f.q + " " + f.a; }).join(" ");
      var hay = [r.brand, r.model, r.fullName, r.cpu, (r.tags || []).join(" "), faqText].join(" ").toLowerCase();
      if (hay.indexOf(q) === -1) return false;
    }
    return true;
  }

  function cardHTML(r) {
    var p = r.ports || {};
    return '' +
      '<div class="card" data-model="' + r.model + '">' +
        (r.image ? '<img class="thumb" src="' + r.image + '" alt="' + r.fullName + '" loading="lazy" />' : '') +
        '<div class="brand">' + r.brand + '</div>' +
        '<div class="model">' + r.model + '</div>' +
        '<div class="row"><span>WiFi 标准</span><b>' + (r.wifiStandard || "-") + '</b></div>' +
        '<div class="row"><span>无线速率</span><b>' + (r.maxSpeed ? r.maxSpeed.combined : "-") + '</b></div>' +
        '<div class="row"><span>网口</span><b>' + (p.lan || 0) + '×LAN / ' + (p.wan || 0) + '×WAN</b></div>' +
        (r.tags && r.tags.length ? '<div class="tags">' + r.tags.map(function (t) { return '<span class="tag">' + t + '</span>'; }).join("") + '</div>' : '') +
      '</div>';
  }

  function render() {
    var q = searchEl.value.trim().toLowerCase();
    var brand = brandEl.value;
    var wifi = wifiEl.value;
    var list = data.filter(function (r) { return matches(r, q, brand, wifi); });

    cardsEl.innerHTML = list.map(cardHTML).join("");
    emptyEl.hidden = list.length !== 0;
    countEl.textContent = "共 " + list.length + " / " + data.length + " 款";
  }

  function openDetail(model) {
    var r = data.filter(function (x) { return x.model === model; })[0];
    if (!r) return;
    var p = r.ports || {};
    var rows = [
      ["品牌", r.brand],
      ["型号", r.model],
      ["全称", r.fullName],
      ["发布年份", r.releaseYear],
      ["CPU", r.cpu],
      ["内存", r.ram],
      ["WiFi 标准", r.wifiStandard],
      ["2.4G 速率", r.maxSpeed ? r.maxSpeed.b2g : "-"],
      ["5G 速率", r.maxSpeed ? r.maxSpeed.b5g : "-"],
      ["合计无线速率", r.maxSpeed ? r.maxSpeed.combined : "-"],
      ["WAN 口", p.wan],
      ["LAN 口", p.lan + "（" + (p.lanType || "-") + "）"],
      ["USB 口", p.usb],
      ["尺寸", r.dimensions],
      ["重量", r.weight],
      ["参考价格", r.price != null ? "¥" + r.price : "-"]
    ];
    modalBody.innerHTML =
      '<div class="brand">' + r.brand + '</div>' +
      '<h2>' + r.model + '</h2>' +
      (r.image ? '<img class="detail-img" src="' + r.image + '" alt="' + r.fullName + '" />' : '') +
      (r.imageCredit ? '<div style="font-size:11px;color:#94a3b8;margin:6px 0 14px">图片：' + r.imageCredit + '</div>' : '') +
      '<div class="spec">' + rows.map(function (kv) {
        return '<div class="item"><span class="k">' + kv[0] + '</span><span class="v">' + (kv[1] != null ? kv[1] : "-") + '</span></div>';
      }).join("") + '</div>' +
      (function () {
        var faqs = [];
        (r.faq || []).forEach(function (f) { faqs.push({ q: f.q, a: f.a, scope: "机型" }); });
        (window.COMMON_FAQ || []).forEach(function (f) { faqs.push({ q: f.q, a: f.a, scope: "通用" }); });
        var html = faqs.map(function (f) {
          return '<div class="faq-item" data-text="' + (f.q + " " + f.a).toLowerCase().replace(/"/g, "") + '">' +
            '<div class="q">Q：' + f.q + ' <span class="scope scope-' + f.scope + '">' + f.scope + '</span></div>' +
            '<div class="a">A：' + f.a + '</div></div>';
        }).join("");
        return '<div class="faq"><h3>常见问题（共 ' + faqs.length + ' 条 · 可搜索）</h3>' +
          '<input id="faqSearch" class="faq-search" type="search" placeholder="模糊搜索问题，如 密码 / 掉线 / 端口转发…" />' +
          '<div id="faqList" class="faq-list">' + html + '</div></div>';
      })() +
      (r.note ? '<div class="note">⚠ ' + r.note + '</div>' : '');
    var fs = document.getElementById("faqSearch");
    if (fs) {
      var list = document.getElementById("faqList");
      fs.addEventListener("input", function () {
        var q = fs.value.trim().toLowerCase();
        list.querySelectorAll(".faq-item").forEach(function (it) {
          var t = it.getAttribute("data-text") || "";
          it.style.display = (!q || t.indexOf(q) !== -1) ? "" : "none";
        });
      });
    }
    modal.hidden = false;
  }

  cardsEl.addEventListener("click", function (e) {
    var card = e.target.closest(".card");
    if (card) openDetail(card.getAttribute("data-model"));
  });
  document.getElementById("modalClose").addEventListener("click", function () { modal.hidden = true; });
  modal.addEventListener("click", function (e) { if (e.target === modal) modal.hidden = true; });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") modal.hidden = true; });

  searchEl.addEventListener("input", render);
  brandEl.addEventListener("change", render);
  wifiEl.addEventListener("change", render);

  render();
})();
