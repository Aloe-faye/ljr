/* ============ 返回顶部按钮 ============ */
const toTop = document.getElementById('toTop');

window.addEventListener('scroll', function () {
  // 往下滚超过 400px 就显示，回到顶部就藏起来
  toTop.classList.toggle('show', window.scrollY > 400);
});

toTop.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ============ 区块滚动淡入 ============ */
const revealList = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealList.forEach(function (el) {
  observer.observe(el);
});
//（注：内容由AI生成）
