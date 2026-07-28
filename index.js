
setTimeout(function () {
    var rows = document.querySelectorAll('#statusPanel .row');
    rows.forEach(function (r, i) {
        setTimeout(function () {
            r.classList.add('secured');
            r.querySelector('.status-pill').textContent = 'PROTECTED';
        }, i * 350);
    });
    setTimeout(function () {
        var s = document.getElementById('score');
        s.textContent = '98 / 100';
    }, rows.length * 350 + 200);
}, 900);

var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
