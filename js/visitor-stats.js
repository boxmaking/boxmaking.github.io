/**
 * 站点访客统计脚本 (Visitor Statistics)
 *
 * 默认使用 Vercount (https://vercount.one) 作为无需注册、开箱即用的 PV/UV 计数器，
 * 替代已移除的不蒜子 (Busuanzi)。
 *
 * 可选：如果你希望获得带后台图表的完整统计（日趋势、来源、地区、设备等），
 * 只需在下方 ANALYTICS_CONFIG 中填入对应平台的 ID，无需修改任何 HTML 文件。
 */
(function () {
  "use strict";

  // 防止重复初始化
  if (window.__visitorStatsInitialized) return;
  window.__visitorStatsInitialized = true;

  // =========================================================================
  // 可选：额外统计后台配置（留空则仅启用 Vercount 前台计数）
  // =========================================================================
  var ANALYTICS_CONFIG = {
    // GoatCounter 站点代码（例如注册后填入 "boxmaking"）
    // 注册地址: https://www.goatcounter.com/
    goatcounterSite: "",

    // Umami Cloud 或自建 Umami 配置
    // 注册地址: https://umami.is/
    umamiWebsiteId: "",
    umamiScriptUrl: "https://cloud.umami.is/script.js",

    // Cloudflare Web Analytics Token
    // 注册地址: https://dash.cloudflare.com/
    cloudflareToken: ""
  };

  function renderStatsBar() {
    if (document.getElementById("visitor-stats")) return;

    var container = document.createElement("p");
    container.id = "visitor-stats";
    container.className = "visitor-stats";
    container.style.cssText =
      "margin-top:0.6em;font-size:0.9em;color:#666;line-height:1.6;";

    container.innerHTML =
      '<span id="vercount_container_site_pv">本站总访问量 <strong id="vercount_value_site_pv">-</strong> 次</span>' +
      ' &nbsp;|&nbsp; ' +
      '<span id="vercount_container_site_uv">本站访客数 <strong id="vercount_value_site_uv">-</strong> 人次</span>' +
      ' &nbsp;|&nbsp; ' +
      '<span id="vercount_container_page_pv">本页阅读量 <strong id="vercount_value_page_pv">-</strong> 次</span>';

    var postamble = document.getElementById("postamble");
    if (postamble) {
      postamble.appendChild(container);
    } else if (document.body) {
      document.body.appendChild(container);
    }
  }

  function loadScript(src, attrs, onError) {
    var script = document.createElement("script");
    script.src = src;
    script.defer = true;
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        script.setAttribute(key, attrs[key]);
      });
    }
    if (typeof onError === "function") {
      script.onerror = onError;
    }
    (document.head || document.body).appendChild(script);
  }

  function init() {
    renderStatsBar();

    // 1. 加载 Vercount（开箱即用，无需注册）
    loadScript("https://events.vercount.one/js", null, function () {
      var el = document.getElementById("visitor-stats");
      if (el) {
        el.title = "统计服务暂时不可用或被浏览器拦截";
      }
    });

    // 2. 可选：加载 GoatCounter
    if (ANALYTICS_CONFIG.goatcounterSite) {
      loadScript("//gc.zgo.at/count.js", {
        "data-goatcounter":
          "https://" + ANALYTICS_CONFIG.goatcounterSite + ".goatcounter.com/count"
      });
    }

    // 3. 可选：加载 Umami
    if (ANALYTICS_CONFIG.umamiWebsiteId) {
      loadScript(ANALYTICS_CONFIG.umamiScriptUrl, {
        "data-website-id": ANALYTICS_CONFIG.umamiWebsiteId
      });
    }

    // 4. 可选：加载 Cloudflare Web Analytics
    if (ANALYTICS_CONFIG.cloudflareToken) {
      loadScript("https://static.cloudflareinsights.com/beacon.min.js", {
        "data-cf-beacon": JSON.stringify({ token: ANALYTICS_CONFIG.cloudflareToken })
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
