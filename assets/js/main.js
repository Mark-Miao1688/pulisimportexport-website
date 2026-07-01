// ===== 移动端导航切换 =====
document.addEventListener('DOMContentLoaded', function () {
    const toggle = document.querySelector('.nav-toggle');
    const menu = document.querySelector('.nav-menu');
    if (toggle && menu) {
        toggle.addEventListener('click', function () {
            menu.classList.toggle('open');
        });
        // 点击菜单项后收起
        menu.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                menu.classList.remove('open');
            });
        });
    }

    // ===== 联系表单提交 =====
    const form = document.querySelector('.contact-form form');
    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            const btn = form.querySelector('.btn-submit');
            const original = btn.textContent;
            btn.textContent = '提交中...';
            btn.disabled = true;
            setTimeout(function () {
                btn.textContent = '✓ 提交成功，我们会尽快联系您！';
                btn.style.background = '#2d7a3e';
                form.reset();
                setTimeout(function () {
                    btn.textContent = original;
                    btn.style.background = '';
                    btn.disabled = false;
                }, 3000);
            }, 800);
        });
    }

    // ===== 数字滚动动画 =====
    const stats = document.querySelectorAll('.stat-num');
    if (stats.length > 0) {
        const animateNum = function (el) {
            const target = parseInt(el.getAttribute('data-target'), 10);
            const suffix = el.getAttribute('data-suffix') || '';
            let current = 0;
            const step = Math.max(1, Math.ceil(target / 40));
            const timer = setInterval(function () {
                current += step;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                el.textContent = current + suffix;
            }, 30);
        };

        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    animateNum(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        stats.forEach(function (stat) {
            observer.observe(stat);
        });
    }

    // ===== 当前年份 =====
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
});
