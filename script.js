// 生态大米 - 页面交互脚本（T8 实现导航栏滚动与平滑锚点）

(function () {
  var nav = document.getElementById("nav");
  if (!nav) return;

  // T8-1: 导航栏滚动时添加/移除 .scrolled，触发阴影效果
  function onScroll() {
    if (window.scrollY > 80) {
      nav.classList.add("scrolled");
    } else {
      nav.classList.remove("scrolled");
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll(); // 初始化状态

  // T8-2: 锚点链接平滑滚动
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    var href = link.getAttribute("href");
    if (href === "#") return;
    link.addEventListener("click", function (e) {
      var target = document.getElementById(href.slice(1));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
})();
