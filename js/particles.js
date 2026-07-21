/* ==========================================================================
   songzejiancai.com — Particle & Matrix Rain Effects
   Computer-science aesthetic background
   ========================================================================== */

(function () {
    'use strict';

    /* ===== Particle Network Canvas ===== */
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let particles = [];
    let width, height;
    let mouseX = -1000, mouseY = -1000;

    function resize() {
        width = canvas.width = window.innerWidth * window.devicePixelRatio;
        height = canvas.height = window.innerHeight * window.devicePixelRatio;
        canvas.style.width = window.innerWidth + 'px';
        canvas.style.height = window.innerHeight + 'px';
        ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
        initParticles();
    }

    function initParticles() {
        const count = window.innerWidth < 768 ? 30 : 70;
        particles = [];
        for (let i = 0; i < count; i++) {
            particles.push({
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                vx: (Math.random() - 0.5) * 0.4,
                vy: (Math.random() - 0.5) * 0.4,
                r: Math.random() * 1.5 + 0.5,
                color: Math.random() > 0.7 ? '#00e5ff' : '#7c4dff'
            });
        }
    }

    function draw() {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        // Update + draw particles
        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0 || p.x > window.innerWidth) p.vx *= -1;
            if (p.y < 0 || p.y > window.innerHeight) p.vy *= -1;

            // Mouse repulsion
            const dx = p.x - mouseX;
            const dy = p.y - mouseY;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 120) {
                p.x += dx / dist * 1.2;
                p.y += dy / dist * 1.2;
            }

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = 0.7;
            ctx.fill();
            ctx.globalAlpha = 1;

            // Connect nearby particles
            for (let j = i + 1; j < particles.length; j++) {
                const q = particles[j];
                const ddx = p.x - q.x;
                const ddy = p.y - q.y;
                const ddist = Math.sqrt(ddx * ddx + ddy * ddy);
                if (ddist < 130) {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(q.x, q.y);
                    ctx.strokeStyle = p.color;
                    ctx.globalAlpha = (1 - ddist / 130) * 0.2;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                    ctx.globalAlpha = 1;
                }
            }
        }

        requestAnimationFrame(draw);
    }

    /* ===== Matrix Rain Canvas ===== */
    const matrixCanvas = document.getElementById('matrix-canvas');
    if (matrixCanvas) {
        const mctx = matrixCanvas.getContext('2d');
        let mWidth, mHeight, drops, fontSize;

        const chars = '01ABCDEFGHIJKLMNOPQRSTUVWXYZ<>{}[]/\\!@#$%^&*()_+-=';

        function resizeMatrix() {
            fontSize = 14;
            mWidth = matrixCanvas.width = window.innerWidth;
            mHeight = matrixCanvas.height = window.innerHeight;
            const cols = Math.floor(mWidth / fontSize);
            drops = new Array(cols).fill(1);
        }

        function drawMatrix() {
            mctx.fillStyle = 'rgba(5, 5, 16, 0.06)';
            mctx.fillRect(0, 0, mWidth, mHeight);
            mctx.fillStyle = '#00e5ff';
            mctx.font = fontSize + 'px monospace';

            for (let i = 0; i < drops.length; i++) {
                const text = chars.charAt(Math.floor(Math.random() * chars.length));
                mctx.fillText(text, i * fontSize, drops[i] * fontSize);
                if (drops[i] * fontSize > mHeight && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
            requestAnimationFrame(drawMatrix);
        }

        resizeMatrix();
        drawMatrix();
        window.addEventListener('resize', resizeMatrix);
    }

    /* ===== Init ===== */
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        resize();
        draw();

        window.addEventListener('resize', resize);
        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });
        window.addEventListener('mouseleave', () => {
            mouseX = -1000;
            mouseY = -1000;
        });
    }

})();