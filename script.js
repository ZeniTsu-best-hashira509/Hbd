// Gestion d'erreur si la photo du gâteau ne charge pas
const cakeImage = document.getElementById('cakeImage');

cakeImage.addEventListener('error', () => {
    cakeImage.style.display = 'none';
    const parent = cakeImage.parentElement;
    parent.style.background = 'linear-gradient(135deg, #facc15 0%, #fde68a 100%)';
    parent.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;font-size:4rem;">🎂</div>';
});

// Petit clin d'œil dans la console
console.log("%c🎂 Joyeux anniversaire, Yumeko !", "color:#facc15; font-size:16px; font-weight:bold;");
console.log("%cFait avec 🧡 par zenitsu hashira", "color:#888; font-size:12px;");
