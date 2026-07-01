/* ============================================
   AI 学习辅助系统 - 公共脚本
   ============================================ */

/**
 * 移动端导航栏切换
 */
function toggleNav() {
  const navLinks = document.getElementById('navLinks');
  navLinks.classList.toggle('open');
}

/**
 * 点击页面其他区域关闭移动端导航
 */
document.addEventListener('click', function (e) {
  const navLinks = document.getElementById('navLinks');
  const navToggle = document.getElementById('navToggle');
  if (navLinks && navToggle && !navLinks.contains(e.target) && !navToggle.contains(e.target)) {
    navLinks.classList.remove('open');
  }
});

/**
 * 筛选按钮切换
 */
document.querySelectorAll('.toolbar').forEach(function (toolbar) {
  const buttons = toolbar.querySelectorAll('.filter-btn');
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      buttons.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
    });
  });
});

/**
 * 滚动时导航栏添加阴影效果
 */
window.addEventListener('scroll', function () {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 10) {
    navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.3)';
  } else {
    navbar.style.boxShadow = 'none';
  }
});

/**
 * 卡片入场动画（Intersection Observer）
 */
(function () {
  const cards = document.querySelectorAll('.card, .feature-card, .stat-card');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    cards.forEach(function (card) {
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      observer.observe(card);
    });
  }
})();
