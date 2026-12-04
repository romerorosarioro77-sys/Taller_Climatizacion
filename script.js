const listaVideos = [
    { archivo: "WhatsApp Video 2026-12-03 at 16.37.40.mp4",     titulo: "Prueba 01: Preparación y montaje" },
    { archivo: "WhatsApp Video 2026-12-03 at 16.37.41.mp4",     titulo: "Prueba 02: Control de conexiones" },
    { archivo: "WhatsApp Video 2026-12-03 at 16.37.47 (1).mp4", titulo: "Prueba 03: Medición de presiones" },
    { archivo: "WhatsApp Video 2026-12-03 at 16.37.47.mp4",     titulo: "Prueba 04: Equipo en funcionamiento" }
];

document.addEventListener("DOMContentLoaded", () => {
    const grid = document.getElementById("videoGrid");
    if (!grid) return;

    listaVideos.forEach((vid, index) => {
        const num = String(index + 1).padStart(2, '0');
        const card = document.createElement("div");
        card.className = "video-card";
        card.innerHTML = `
            <video src="media/${vid.archivo}#t=0.5" controls playsinline preload="metadata"></video>
            <div class="video-info">
                <span class="clip-num">#${num}</span>
                <span class="clip-title">${vid.titulo}</span>
            </div>
        `;
        grid.appendChild(card);
    });
});

function openTab(tabId, btn) {
    document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    
    document.getElementById(tabId).classList.add('active');
    btn.classList.add('active');

    document.querySelectorAll('video').forEach(v => v.pause());
}


function openModal(src, caption) {
    document.getElementById('modalImg').src = src;
    document.getElementById('modalCaption').textContent = caption;
    document.getElementById('imgModal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('imgModal').style.display = 'none';
}
