const combos = {
  fraunces:   { display: '"Fraunces", serif',        weight: '600', sub: '"Inter", sans-serif',        subWeight: '400' },
  playfair:   { display: '"Playfair Display", serif', weight: '900', sub: '"Work Sans", sans-serif',     subWeight: '400' },
  grotesk:    { display: '"Space Grotesk", sans-serif', weight: '700', sub: '"IBM Plex Mono", monospace', subWeight: '400' },
  bebas:      { display: '"Bebas Neue", sans-serif',  weight: '400', sub: '"Source Serif 4", serif',     subWeight: '400' },
  dm:         { display: '"DM Serif Display", serif', weight: '400', sub: '"DM Sans", sans-serif',       subWeight: '400' },
  instrument: { display: '"Instrument Serif", serif', weight: '400', sub: '"Space Mono", monospace',     subWeight: '400' }
};

const canvas = document.getElementById('specimenCanvas');
const ctx = canvas.getContext('2d');
const nameInput = document.getElementById('nameInput');
const comboSelect = document.getElementById('comboSelect');
const generateBtn = document.getElementById('generateBtn');
const downloadBtn = document.getElementById('downloadBtn');

const CANVAS_W = 1000;
const CANVAS_H = 1250;
const MARGIN = 90;

async function loadComboFonts(combo) {
  await Promise.all([
    document.fonts.load(`${combo.weight} 140px ${combo.display}`),
    document.fonts.load(`${combo.subWeight} 24px ${combo.sub}`)
  ]);
  await document.fonts.ready;
}

function fitFontSize(text, family, weight, maxWidth, startSize) {
  let size = startSize;
  ctx.font = `${weight} ${size}px ${family}`;
  while (ctx.measureText(text).width > maxWidth && size > 40) {
    size -= 2;
    ctx.font = `${weight} ${size}px ${family}`;
  }
  return size;
}

async function renderSpecimen() {
  const name = (nameInput.value || 'Tu nombre').trim();
  const comboKey = comboSelect.value;
  const combo = combos[comboKey];

  await loadComboFonts(combo);

  const bg = '#f4f0e6';
  const ink = '#141311';
  const accent = '#ff5a36';
  const maxWidth = CANVAS_W - MARGIN * 2;

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  ctx.fillStyle = ink;
  ctx.font = `${combo.subWeight} 22px ${combo.sub}`;
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('TALLER DE TIPOGRAFÍA · VOL. 1', MARGIN, 130);

  ctx.strokeStyle = accent;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(MARGIN, 160);
  ctx.lineTo(MARGIN + 64, 160);
  ctx.stroke();

  const size = fitFontSize(name, combo.display, combo.weight, maxWidth, 150);
  ctx.font = `${combo.weight} ${size}px ${combo.display}`;
  ctx.fillStyle = ink;
  const nameY = CANVAS_H / 2 + size * 0.32;
  ctx.fillText(name, MARGIN, nameY);

  ctx.fillStyle = accent;
  ctx.font = `${combo.subWeight} 20px ${combo.sub}`;
  ctx.fillText('Certificado de asistencia', MARGIN, CANVAS_H - 160);

  ctx.fillStyle = ink;
  ctx.font = `${combo.subWeight} 16px ${combo.sub}`;
  ctx.fillText('Facultad de arte · 2026', MARGIN, CANVAS_H - 130);

  ctx.textAlign = 'right';
  ctx.font = `${combo.subWeight} 14px ${combo.sub}`;
  ctx.fillStyle = ink;
  const comboLabel = comboSelect.options[comboSelect.selectedIndex].text;
  ctx.fillText(comboLabel, CANVAS_W - MARGIN, CANVAS_H - 90);
  ctx.textAlign = 'left';

  downloadBtn.disabled = false;
}

function downloadSpecimen() {
  const name = (nameInput.value || 'poster').trim().toLowerCase().replace(/\s+/g, '-');
  const link = document.createElement('a');
  link.download = `${name}-tipografia.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

generateBtn.addEventListener('click', renderSpecimen);
downloadBtn.addEventListener('click', downloadSpecimen);
nameInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') renderSpecimen();
});

window.addEventListener('load', renderSpecimen);
