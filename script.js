// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

// Intersection Observer for fade animations
const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // 등장 지연은 등장에만 쓰고 지운다 — 남겨두면 마우스 효과까지 늦어진다
            // 지연은 절반만 써서 카드가 빠르게 이어지게 한다
            entry.target.style.animationDelay = (parseFloat(entry.target.style.transitionDelay) || 0) / 2 + 's';
            entry.target.style.transitionDelay = '';
            entry.target.classList.add('visible');
            fadeObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.02 });

// 첫 화면(.fade-in)은 아래에서 차례로 띄운다. 여기서 함께 관찰하면 한꺼번에 나타난다
document.querySelectorAll('.fade-up').forEach(el => fadeObserver.observe(el));

// Counter animation
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));

function animateCounter(el) {
    const target = parseInt(el.dataset.target);
    const duration = 1100;
    const startTime = performance.now();

    const easeOut = t => 1 - Math.pow(1 - t, 3);

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const value = Math.floor(easeOut(progress) * target);
        el.textContent = value.toLocaleString();
        if (progress < 1) requestAnimationFrame(update);
        else el.textContent = target.toLocaleString();
    }

    requestAnimationFrame(update);
}

// 첫 화면 글자의 글꼴을 먼저 받아, 등장 도중에 글꼴이 바뀌며 덜컥거리는 것을 막는다.
// 느린 회선에서는 0.2초까지만 기다린다.
function heroFontsReady(root) {
    if (!document.fonts || !root) return Promise.resolve();
    const text = root.textContent;
    const loads = [400, 500, 700, 900].map(w => document.fonts.load(w + ' 1em "Noto Sans KR"', text));
    return Promise.race([
        Promise.all(loads).catch(() => {}),
        new Promise(resolve => setTimeout(resolve, 200)),
    ]);
}

// Hero staggered fade in
heroFontsReady(document.getElementById('hero')).then(() => {
    document.querySelectorAll('#hero .fade-in').forEach((el, i) => {
        setTimeout(() => el.classList.add('visible'), i * 55);
    });
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
            e.preventDefault();
            const offset = 80;
            const top = target.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    });
});
